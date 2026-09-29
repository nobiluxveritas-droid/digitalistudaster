const COUPONS = {
  'DTT10': { percent: 10, label: '10% kedvezmény' },
  'DTT15': { percent: 15, label: '15% kedvezmény' },
  'DTT20': { percent: 20, label: '20% kedvezmény' },
  'SYNK':  { percent: 15, label: '15% SYNK partner kedvezmény' },
  'WELCOME': { percent: 5, label: '5% üdvözlő kedvezmény' },
};

Deno.serve(async (req) => {
  try {
    const { code } = await req.json();
    if (!code) {
      return Response.json({ valid: false, message: 'Nincs megadva kód' });
    }
    const coupon = COUPONS[code.toUpperCase().trim()];
    if (coupon) {
      return Response.json({ valid: true, percent: coupon.percent, label: coupon.label });
    }
    return Response.json({ valid: false, message: 'Érvénytelen kuponkód' });
  } catch (error) {
    return Response.json({ valid: false, message: error.message }, { status: 500 });
  }
});