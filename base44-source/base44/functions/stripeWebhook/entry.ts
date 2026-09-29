import Stripe from 'npm:stripe@17.7.0';
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

async function updateHubspotAfterPurchase({ email, name, courses }) {
  const token = Deno.env.get('HUBSPOT_API_TOKEN');
  if (!token) return;

  // Find contact
  const searchRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts/search', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: 'email', operator: 'EQ', value: email }] }] }),
  });
  const searchData = await searchRes.json();
  const existing = searchData.results && searchData.results[0];

  const firstName = name ? name.split(' ').slice(1).join(' ') || name : '';
  const lastName = name ? name.split(' ')[0] : '';

  const properties = {
    email,
    firstname: firstName,
    lastname: lastName,
    lifecyclestage: 'customer',
    hs_content_membership_notes: courses,
  };

  let contactId;
  if (existing) {
    contactId = existing.id;
    await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ properties }),
    });
    console.log('HubSpot contact updated to customer:', email);
  } else {
    const createRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ properties }),
    });
    const created = await createRes.json();
    contactId = created.id;
    console.log('HubSpot contact created as customer:', email);
  }

  // Add engagement note with purchase details
  if (contactId) {
    const noteBody = `Tanfolyam vásárlás: ${courses}\nDátum: ${new Date().toLocaleDateString('hu-HU')}`;
    await fetch('https://api.hubapi.com/crm/v3/objects/notes', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        properties: { hs_note_body: noteBody, hs_timestamp: Date.now().toString() },
        associations: [{ to: { id: contactId }, types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 202 }] }],
      }),
    });
    console.log('HubSpot note added for:', email);
  }
}

Deno.serve(async (req) => {
  const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'));
  const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');

  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  let event;
  try {
    event = await stripe.webhooks.constructEventAsync(body, signature, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return new Response('Webhook Error', { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const email = session.metadata?.customer_email || session.customer_email || session.customer_details?.email;
    const name = session.metadata?.customer_name || session.customer_details?.name || '';
    const courses = session.metadata?.enrolled_courses || '';
    const amountPaid = session.amount_total ? `${(session.amount_total).toLocaleString('hu-HU')} Ft` : '';

    console.log(`Payment completed for: ${email}, courses: ${courses}`);

    if (email) {
      // 1. Update HubSpot
      updateHubspotAfterPurchase({ email, name, courses }).catch(err =>
        console.error('HubSpot update error:', err.message)
      );

      // 2. Mark purchases as paid + increment seats
      try {
        const base44 = createClientFromRequest(req);
        const pendingPurchases = await base44.asServiceRole.entities.Purchase.filter({ stripe_session_id: session.id });
        for (const p of (pendingPurchases || [])) {
          await base44.asServiceRole.entities.Purchase.update(p.id, { payment_status: 'paid' });
          // Increment seats_taken on the occurrence
          if (p.occurrence_id) {
            try {
              const occ = await base44.asServiceRole.entities.CourseOccurrence.get(p.occurrence_id);
              if (occ) {
                const newSeats = (occ.seats_taken || 0) + 1;
                const updates = { seats_taken: newSeats };
                if (occ.capacity && newSeats >= occ.capacity) updates.status = 'full';
                else if (occ.capacity && newSeats / occ.capacity >= 0.8) updates.status = 'almost_full';
                await base44.asServiceRole.entities.CourseOccurrence.update(occ.id, updates);
              }
            } catch (occErr) { console.error('Occurrence update error:', occErr.message); }
          }
        }
      } catch (err) { console.error('Purchase update error:', err.message); }

      // 3. Send follow-up email via Base44
      try {
        const firstName = name ? name.split(' ').slice(-1)[0] : 'tanuló';
        const courseList = courses ? courses.split(', ').map(c => `• ${c}`).join('\n') : 'tanfolyam';

        await base44.asServiceRole.integrations.Core.SendEmail({
          to: email,
          subject: `Köszönjük a vásárlásodat! 🎉 – Digitális TudásTér`,
          body: `
Szia ${firstName}!

Köszönjük, hogy a Digitális TudásTér-t választottad! 🎓

Sikeres vásárlásod részletei:
${courseList}
${amountPaid ? `Összeg: ${amountPaid}` : ''}

Hamarosan e-mailben küldjük a hozzáférési adatokat és a részletes útmutatót.

Ha kérdésed van, keress minket bátran:
📧 info@digitalistudaster.hu

Jó tanulást kívánunk!

Bartos Balázs
Digitális TudásTér
          `.trim(),
          from_name: 'Digitális TudásTér',
        });
        console.log('Follow-up email sent to:', email);
      } catch (err) {
        console.error('Email send error:', err.message);
      }
    }
  }

  return Response.json({ received: true });
});