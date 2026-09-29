import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

/**
 * Seed/sync függvény: a központi EVENTS_2026 adatokat szinkronizálja az Event entitásba.
 * Ezzel nem kell 50+ eseményt kézzel felvinni az admin panelen.
 *
 * Hívás: base44.functions.invoke('seedEvents', {})
 * A függvény slug alapján upsert-el: ha létezik már az esemény, frissíti, ha nem, létrehozza.
 */
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type,authorization' },
    });
  }

  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Admin only' }, { status: 403 });

    const body = await req.json();
    const events = body.events;

    if (!Array.isArray(events) || events.length === 0) {
      return Response.json({ error: 'No events data provided' }, { status: 400 });
    }

    // Jelenlegi események lekérése slug alapján
    const existingEvents = await base44.asServiceRole.entities.Event.filter({});
    const existingMap = new Map();
    for (const e of existingEvents) {
      if (e.slug) existingMap.set(e.slug, e);
    }

    let created = 0;
    let updated = 0;
    let skipped = 0;

    for (const evt of events) {
      if (!evt.slug || !evt.date || !evt.title) {
        skipped++;
        continue;
      }

      const record = {
        title: evt.title,
        slug: evt.slug,
        course_id: evt.course_id || null,
        parent_program_id: evt.parent_program_id || null,
        date: evt.date,
        start_time: evt.start_time || '',
        end_time: evt.end_time || '',
        event_type: evt.eventType || evt.event_type || 'single_course',
        format: evt.format || 'online',
        category: evt.category || '',
        location: evt.location || '',
        online_link: evt.online_link || '',
        description: evt.description || '',
        is_public: evt.is_public !== false,
        is_featured: evt.is_featured === true,
        is_milestone: evt.is_milestone === true,
        signup_link: evt.signup_link || '',
        cover_image: evt.cover_image || '',
      };

      // Árak beállítása a course katalógusból (ha van course_id)
      if (evt.course_id) {
        // Árakat a frontend küldi, ha meg vannak adva
        if (evt.intro_price != null) record.intro_price = evt.intro_price;
        if (evt.normal_price != null) record.normal_price = evt.normal_price;
        if (evt.intro_price_until) record.intro_price_until = evt.intro_price_until;
        if (evt.earlybird_discount != null) record.earlybird_discount = evt.earlybird_discount;
        if (evt.earlybird_until) record.earlybird_until = evt.earlybird_until;
      }

      // Webinároknak nincs ára
      if (record.event_type === 'webinar') {
        record.intro_price = 0;
        record.normal_price = 0;
      }

      // Project session-nek nincs külön ára
      if (record.event_type === 'project_session') {
        record.intro_price = null;
        record.normal_price = null;
      }

      const existing = existingMap.get(evt.slug);
      if (existing) {
        await base44.asServiceRole.entities.Event.update(existing.id, record);
        updated++;
      } else {
        await base44.asServiceRole.entities.Event.create(record);
        created++;
      }
    }

    console.log(`Seed complete: ${created} created, ${updated} updated, ${skipped} skipped`);

    return Response.json({
      success: true,
      created,
      updated,
      skipped,
      total: events.length,
    });
  } catch (error) {
    console.error('seedEvents error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});