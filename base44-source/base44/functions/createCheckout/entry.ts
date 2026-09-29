import Stripe from 'npm:stripe@17.7.0';
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

async function syncToHubspot({ email, name, firstName: fName, lastName: lName, items, courseName }) {
  const token = Deno.env.get('HUBSPOT_API_TOKEN');
  if (!token) { console.warn('HUBSPOT_API_TOKEN not set'); return; }
  const firstName = fName || (name ? name.split(' ').slice(1).join(' ') || name : '');
  const lastName = lName || (name ? name.split(' ')[0] : '');
  const courseList = items ? items.map(i => i.title || i.name).join(', ') : (courseName || '');

  // Search for existing contact
  const searchRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts/search', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: 'email', operator: 'EQ', value: email }] }] }),
  });
  const searchData = await searchRes.json();
  const existing = searchData.results && searchData.results[0];

  const properties = {
    email,
    firstname: firstName,
    lastname: lastName,
    ...(courseList && { hs_content_membership_notes: courseList }),
  };

  if (existing) {
    await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${existing.id}`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ properties }),
    });
    console.log('HubSpot contact updated:', email);
  } else {
    await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ properties }),
    });
    console.log('HubSpot contact created:', email);
  }
}

// Kuponkódok – itt bővítheted
const COUPONS = {
  'DTT10': { percent: 10, label: '10% kedvezmény' },
  'DTT15': { percent: 15, label: '15% kedvezmény' },
  'DTT20': { percent: 20, label: '20% kedvezmény' },
  'SYNK':  { percent: 15, label: '15% SYNK partner kedvezmény' },
  'WELCOME': { percent: 5, label: '5% üdvözlő kedvezmény' },
};

Deno.serve(async (req) => {
  try {
    const body = await req.json();

    // Támogatja mind a kosár (items tömb) mind az egyedi (courseName+price) módot
    const { items, courseName, price, successUrl, cancelUrl, couponCode, customerEmail, customerName, customerFirstName, customerLastName, customerPhone, note,
      billingName, billingCountry, billingZip, billingCity, billingAddress, taxNumber, isCompany, consentMarketing, consentSms } = body;

    const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'));

    // Kuponkód validálás
    let discountPercent = 0;
    let couponLabel = null;
    if (couponCode) {
      const coupon = COUPONS[couponCode.toUpperCase().trim()];
      if (coupon) {
        discountPercent = coupon.percent;
        couponLabel = coupon.label;
      }
    }

    // Line items összeállítása
    let lineItems = [];

    if (items && Array.isArray(items) && items.length > 0) {
      lineItems = items.map(item => {
        let unitAmount = Math.round(item.price * 100);
        if (discountPercent > 0) {
          unitAmount = Math.round(unitAmount * (1 - discountPercent / 100));
        }
        return {
          price_data: {
            currency: 'huf',
            product_data: { name: item.title || item.name },
            unit_amount: unitAmount,
          },
          quantity: 1,
        };
      });
    } else if (courseName && price) {
      let unitAmount = Math.round(price * 100);
      if (discountPercent > 0) {
        unitAmount = Math.round(unitAmount * (1 - discountPercent / 100));
      }
      lineItems = [{
        price_data: {
          currency: 'huf',
          product_data: { name: courseName },
          unit_amount: unitAmount,
        },
        quantity: 1,
      }];
    } else {
      return Response.json({ error: 'Missing items or courseName/price' }, { status: 400 });
    }

    if (!successUrl || !cancelUrl) {
      return Response.json({ error: 'Missing successUrl or cancelUrl' }, { status: 400 });
    }

    const sessionParams = {
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        base44_app_id: Deno.env.get('BASE44_APP_ID'),
        coupon_code: couponCode || '',
        customer_name: customerName || '',
        customer_first_name: customerFirstName || '',
        customer_last_name: customerLastName || '',
        customer_phone: customerPhone || '',
        customer_email: customerEmail || '',
        order_note: (note || '').substring(0, 500),
        enrolled_courses: (items ? items.map(i => i.title || i.name) : [courseName]).filter(Boolean).join(', ').substring(0, 500),
      },
    };

    if (customerEmail) {
      sessionParams.customer_email = customerEmail;
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    // HubSpot contact sync (non-blocking)
    if (customerEmail) {
      syncToHubspot({ email: customerEmail, name: customerName, firstName: customerFirstName, lastName: customerLastName, items, courseName }).catch(err =>
        console.error('HubSpot sync error:', err.message)
      );
    }

    // Purchase records mentése (non-blocking)
    try {
      const base44 = createClientFromRequest(req);
      const fullName = customerName || `${customerLastName || ''} ${customerFirstName || ''}`.trim();
      const purchasedItems = items && Array.isArray(items) ? items : [{ title: courseName, price, date: null, time: null }];
      for (const item of purchasedItems) {
        base44.asServiceRole.entities.Purchase.create({
          customer_email: customerEmail || '',
          customer_name: fullName,
          customer_first_name: customerFirstName || '',
          customer_last_name: customerLastName || '',
          customer_phone: customerPhone || '',
          course_title: item.title || item.name || courseName || '',
          occurrence_id: item.occurrenceId || '',
          occurrence_date: item.date || '',
          occurrence_time: item.time || '',
          delivery_mode: item.deliveryMode || '',
          amount: Math.round((item.price || price || 0) * (1 - discountPercent / 100)),
          currency: 'HUF',
          payment_status: 'pending',
          purchase_type: 'course_purchase',
          stripe_session_id: session.id,
          coupon_code: couponCode || '',
          billing_name: billingName || fullName,
          billing_country: billingCountry || '',
          billing_zip: billingZip || '',
          billing_city: billingCity || '',
          billing_address: billingAddress || '',
          tax_number: taxNumber || '',
          is_company: !!isCompany,
          consent_marketing: !!consentMarketing,
          consent_sms: !!consentSms,
          customer_note: (note || '').substring(0, 500),
        }).catch(err => console.error('Purchase save error:', err.message));
      }
    } catch (err) {
      console.error('Purchase tracking setup error:', err.message);
    }

    return Response.json({ url: session.url, discountPercent, couponLabel });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});