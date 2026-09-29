import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const body = await req.json();
    const {
      webinarTitle, webinarDate, webinarTime,
      customerName, customerEmail, customerPhone,
      consentMarketing, consentSms, courseTitle, occurrenceId, occurrenceDate,
    } = body;

    if (!customerEmail || !customerName) {
      return Response.json({ error: 'Hiányzó kötelező adatok (név, e-mail)' }, { status: 400 });
    }

    const base44 = createClientFromRequest(req);

    // Webinár jelentkezés mentése (purchase entitás, payment_status = free)
    const purchase = await base44.asServiceRole.entities.Purchase.create({
      customer_email: customerEmail,
      customer_name: customerName,
      customer_phone: customerPhone || '',
      course_title: courseTitle || webinarTitle,
      occurrence_id: occurrenceId || '',
      occurrence_date: occurrenceDate || webinarDate,
      occurrence_time: webinarTime || '',
      purchase_type: 'webinar_registration',
      payment_status: 'free',
      amount: 0,
      currency: 'HUF',
      consent_marketing: !!consentMarketing,
      consent_sms: !!consentSms,
    });

    // Megerősítő e-mail küldése
    try {
      const dateStr = occurrenceDate || webinarDate || 'hamarosan';
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: customerEmail,
        subject: `Sikeres webinár jelentkezés: ${courseTitle || webinarTitle}`,
        body: `Szia ${customerName}!

Sikeresen jelentkeztél a következő webinárra:

📱 ${courseTitle || webinarTitle}
📅 Dátum: ${dateStr}
⏰ Időpont: ${webinarTime || 'Hamarosan'}

Hamarosan küldjük a pontos csatlakozási linket és a részletes információkat!

Üdvözlettel,
Digitális TudásTér csapata`,
      });
    } catch (emailErr) {
      console.error('Email error:', emailErr.message);
    }

    return Response.json({ success: true, purchaseId: purchase.id });
  } catch (error) {
    console.error('Webinar registration error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});