import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type,authorization' } });
  }

  try {
    let body = {};
    try { body = await req.json(); } catch {}

    // No token → return public site key
    if (!body.token) {
      const siteKey = Deno.env.get('reCAPTCHA_SITE_KEY');
      if (!siteKey) return Response.json({ error: 'reCAPTCHA not configured' }, { status: 500 });
      return Response.json({ siteKey });
    }

    // Token provided → verify
    const secretKey = Deno.env.get('reCAPTCHA_SECRET_KEY');
    if (!secretKey) return Response.json({ success: false, error: 'reCAPTCHA not configured' }, { status: 500 });

    const verifyRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `secret=${secretKey}&response=${body.token}`,
    });
    const verifyData = await verifyRes.json();
    console.log('reCAPTCHA verification:', JSON.stringify(verifyData));

    if (!verifyData.success) {
      return Response.json({ success: false, error: 'reCAPTCHA verification failed' }, { status: 400 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('verifyRecaptcha error:', error.message);
    return Response.json({ success: false, error: 'Server error' }, { status: 500 });
  }
});