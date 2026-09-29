import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    if (req.method !== 'POST') {
      return Response.json({ error: 'Method not allowed' }, { status: 405 });
    }

    const body = await req.json();
    const email = body?.email?.trim().toLowerCase();
    const firstName = body?.firstName?.trim() || '';
    const consent = body?.consent === true;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: 'Érvénytelen e-mail cím.' }, { status: 400 });
    }
    if (!consent) {
      return Response.json({ error: 'A hozzájárulás szükséges a feliratkozáshoz.' }, { status: 400 });
    }

    // 1. Mentjük az adatbázisba (fallback — mindig sikeres legyen)
    const base44 = createClientFromRequest(req);
    const existing = await base44.asServiceRole.entities.NewsletterSubscriber.filter({ email });
    if (!existing || existing.length === 0) {
      await base44.asServiceRole.entities.NewsletterSubscriber.create({
        email,
        first_name: firstName,
        source: 'footer',
        hubspot_synced: false,
      });
    }

    // 2. Próbáljuk HubSpot-ba szinkronizálni (nem blokkolja a sikert ha elhal)
    let hubspotOk = false;
    try {
      const token = Deno.env.get('HUBSPOT_API_TOKEN')?.trim();
      if (token) {
        const authHeaders = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };

        // Keresés: létezik-e már a kontakt
        const searchRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts/search', {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: 'email', operator: 'EQ', value: email }] }] }),
        });

        const props = {
          email,
          lifecyclestage: 'subscriber',
          leadsource: 'newsletter_footer',
        };
        if (firstName) props.firstname = firstName;

        let hubRes;
        if (searchRes.ok) {
          const searchData = await searchRes.json();
          const contactId = searchData.results?.[0]?.id;
          if (contactId) {
            hubRes = await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`, {
              method: 'PATCH',
              headers: authHeaders,
              body: JSON.stringify({ properties: props }),
            });
          } else {
            hubRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
              method: 'POST',
              headers: authHeaders,
              body: JSON.stringify({ properties: props }),
            });
          }
        } else {
          // Ha a keresés nem megy, próbáljuk direkt létrehozni
          hubRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify({ properties: props }),
          });
        }

        if (hubRes && hubRes.ok) {
          hubspotOk = true;
          // Frissítjük az entitást: HubSpot szinkron sikeres
          const subs = await base44.asServiceRole.entities.NewsletterSubscriber.filter({ email });
          if (subs && subs.length > 0) {
            await base44.asServiceRole.entities.NewsletterSubscriber.update(subs[0].id, { hubspot_synced: true });
          }
        } else if (hubRes) {
          const errText = await hubRes.text();
          console.error('HubSpot sync failed:', hubRes.status, errText);
        }
      }
    } catch (hubErr) {
      console.error('HubSpot sync error (non-blocking):', hubErr.message);
    }

    return Response.json({ success: true, message: 'Sikeres feliratkozás!', hubspot_synced: hubspotOk });
  } catch (error) {
    console.error('subscribeNewsletter error:', error);
    return Response.json({ error: error.message || 'Váratlan hiba.' }, { status: 500 });
  }
});