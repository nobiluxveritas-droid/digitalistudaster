import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { accessToken } = await base44.asServiceRole.connectors.getConnection('google_search_console');

    const body = await req.json().catch(() => ({}));
    const action = body.action || 'performance';
    const siteUrl = body.siteUrl || 'sc-domain:digitalisztudaster.hu';

    // Helper: fetch with auth
    const gscFetch = (url, options = {}) =>
      fetch(url, {
        ...options,
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
      }).then(r => r.json());

    // ── LIST SITES ───────────────────────────────────────────────────────────
    if (action === 'sites') {
      const data = await gscFetch('https://www.googleapis.com/webmasters/v3/sites');
      return Response.json({ sites: data.siteEntry || [] });
    }

    // ── SEARCH PERFORMANCE (last 28 days) ────────────────────────────────────
    if (action === 'performance') {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - 28);
      const fmt = d => d.toISOString().split('T')[0];

      const [byDate, byPage, byQuery] = await Promise.all([
        // Daily trend
        gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`, {
          method: 'POST',
          body: JSON.stringify({
            startDate: fmt(startDate), endDate: fmt(endDate),
            dimensions: ['date'], rowLimit: 28,
          }),
        }),
        // Top pages
        gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`, {
          method: 'POST',
          body: JSON.stringify({
            startDate: fmt(startDate), endDate: fmt(endDate),
            dimensions: ['page'], rowLimit: 10,
          }),
        }),
        // Top queries
        gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`, {
          method: 'POST',
          body: JSON.stringify({
            startDate: fmt(startDate), endDate: fmt(endDate),
            dimensions: ['query'], rowLimit: 10,
          }),
        }),
      ]);

      const daily = (byDate.rows || []).map(r => ({
        date: r.keys[0],
        clicks: r.clicks,
        impressions: r.impressions,
        ctr: +(r.ctr * 100).toFixed(1),
        position: +r.position.toFixed(1),
      }));

      const totals = daily.reduce((acc, d) => ({
        clicks: acc.clicks + d.clicks,
        impressions: acc.impressions + d.impressions,
      }), { clicks: 0, impressions: 0 });

      return Response.json({
        daily,
        totals,
        topPages: (byPage.rows || []).map(r => ({
          page: r.keys[0].replace(/^https?:\/\/[^/]+/, ''),
          clicks: r.clicks, impressions: r.impressions,
          ctr: +(r.ctr * 100).toFixed(1), position: +r.position.toFixed(1),
        })),
        topQueries: (byQuery.rows || []).map(r => ({
          query: r.keys[0],
          clicks: r.clicks, impressions: r.impressions,
          ctr: +(r.ctr * 100).toFixed(1), position: +r.position.toFixed(1),
        })),
      });
    }

    // ── SITEMAPS ─────────────────────────────────────────────────────────────
    if (action === 'sitemaps') {
      const data = await gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/sitemaps`);
      const sitemaps = (data.sitemap || []).map(s => ({
        path: s.path,
        lastSubmitted: s.lastSubmitted,
        isPending: s.isPending,
        isSitemapsIndex: s.isSitemapsIndex,
        lastDownloaded: s.lastDownloaded,
        warnings: s.warnings || 0,
        errors: s.errors || 0,
        contents: (s.contents || []).map(c => ({ type: c.type, submitted: c.submitted, indexed: c.indexed })),
      }));
      return Response.json({ sitemaps });
    }

    // ── URL INSPECTION ───────────────────────────────────────────────────────
    if (action === 'inspect') {
      const inspectionUrl = body.url;
      if (!inspectionUrl) return Response.json({ error: 'url required' }, { status: 400 });
      const data = await gscFetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
        method: 'POST',
        body: JSON.stringify({ inspectionUrl, siteUrl }),
      });
      return Response.json({ result: data.inspectionResult });
    }

    return Response.json({ error: 'Unknown action' }, { status: 400 });

  } catch (error) {
    console.error('[searchConsole]', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});