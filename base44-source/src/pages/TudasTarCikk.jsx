import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Clock, ArrowLeft, ArrowRight, BookOpen, CheckCircle, ListChecks } from 'lucide-react';
import { getArticleBySlug, getRelatedArticles, getCategoryColor } from '../lib/articles';
import ScrollProgress from '../components/articles/ScrollProgress';
import ArticleHeroImage from '../components/articles/ArticleHeroImage';
import ArticleContentImage from '../components/articles/ArticleContentImage';
import FunFactCard from '../components/articles/FunFactCard';
import ArticleCTA from '../components/articles/ArticleCTA';
import RelatedTrainingCards from '../components/articles/RelatedTrainingCards';
import { useOGMeta } from '../lib/useOGMeta';
import { getOGImage } from '../lib/ogImages';
import SocialPostCopyBlock from '../components/articles/SocialPostCopyBlock';
import HtmlInfographic from '../components/articles/HtmlInfographic';


function RelatedCard({ article }) {
  const color = getCategoryColor(article.category);
  return (
    <Link to={`/tudastar/${article.slug}`}
      className="group bg-white rounded-2xl border border-soft-border p-5 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col gap-3">
      <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white w-fit" style={{ background: color }}>{article.category}</span>
      <h3 className="font-bold text-graphite text-sm leading-snug group-hover:text-pulse-orange transition-colors">{article.title}</h3>
      <span className="flex items-center gap-1 text-xs text-muted-foreground mt-auto">
        <Clock className="w-3 h-3" />{article.readTime}
      </span>
    </Link>
  );
}

export default function TudasTarCikk() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 80]);

  // OG image + Facebook post (a hook-ot az early return előtt kell hívnunk)
  const ogData = article ? getOGImage(article.slug) : null;
  const heroImage = ogData?.ogImage || article?.heroImage?.url || article?.image || '';
  const heroImageAlt = ogData?.ogAlt || article?.heroImage?.alt || article?.title || '';
  const metaDesc = article?.metaDescription || article?.metaDesc || '';
  const canonicalUrl = article ? `https://digitalistudaster.hu/tudastar/${article.slug}` : '';
  const ogImage = ogData?.ogImage || heroImage;
  const ogAlt = ogData?.ogAlt || heroImageAlt;

  useOGMeta({
    url: canonicalUrl,
    title: article?.metaTitle || article?.seoTitle || article?.title || '',
    description: metaDesc || article?.excerpt || '',
    image: ogImage,
    imageAlt: ogAlt,
  });

  useEffect(() => {
    if (article) {
      document.title = article.metaTitle || article.seoTitle;
      window.scrollTo(0, 0);
    }
  }, [slug, article]);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <BookOpen className="w-12 h-12 text-muted-foreground/30" />
        <h1 className="text-2xl font-bold text-deep-purple">A cikk nem található</h1>
        <Link to="/tudastar" className="text-pulse-orange font-semibold flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Vissza a Tudástárhoz
        </Link>
      </div>
    );
  }

  const color = getCategoryColor(article.category);
  const related = getRelatedArticles(article.related || []).slice(0, 3);

  // Új mezők támogatása (fallback a régi mezőkre)
  const empathyText = article.empathyIntro;
  const funFacts = article.funFacts || [];
  const infographic = article.infographic;
  const checklist = article.checklist;
  const relatedOfferings = article.relatedOfferings || [];
  const fbPost = ogData?.fbPost || article.fbPost;


  return (
    <div>
      <ScrollProgress />

      {/* ─── HERO ────────────────────────────────────────── */}
      <section ref={heroRef} className="relative overflow-hidden pt-14 pb-0 px-4"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        {/* Parallax háttér elemek */}
        {!prefersReduced && (
          <motion.div style={{ y: parallaxY }} className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20"
              style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(30%, -40%)', filter: 'blur(60px)' }} />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-15"
              style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />
          </motion.div>
        )}

        <div className="relative z-10 max-w-3xl mx-auto pb-8">
          <Link to="/tudastar"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Vissza a Tudástárhoz
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block text-xs font-bold px-3 py-1.5 rounded-full text-white mb-4"
              style={{ background: color }}>{article.category}</span>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">{article.title}</h1>
            <p className="text-white/60 text-base md:text-lg leading-relaxed mb-6">{article.excerpt}</p>
            <div className="flex items-center gap-4 text-white/65 text-sm">
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{article.readTime} olvasás</span>
            </div>
          </motion.div>
        </div>

        {/* Hero kép - animált mask reveal */}
        {heroImage && (
          <div className="relative z-10 max-w-4xl mx-auto pb-12">
            <ArticleHeroImage
              src={heroImage}
              alt={heroImageAlt}
              aspectRatio={article.heroImage?.aspectRatio || '16:9'}
              className="shadow-2xl"
            />
          </div>
        )}
      </section>

      {/* ─── TARTALOM ────────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-4 py-12 md:py-16">
        {/* Meta description csak SEO miatt (rejtett) */}
        {metaDesc && <p className="sr-only">{metaDesc}</p>}

        {/* Intro / Empátia blokk */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-base md:text-xl text-graphite leading-relaxed mb-6 sm:mb-8 font-medium border-l-4 pl-4 sm:pl-5"
          style={{ borderColor: color }}
        >
          {article.intro}
        </motion.p>

        {/* Empátia blokk */}
        {empathyText && (
          <div className="rounded-2xl bg-warm-pearl/50 border border-soft-border p-5 mb-10">
            <p className="text-graphite/80 leading-relaxed italic">
              {empathyText}
            </p>
          </div>
        )}

        {/* Tartalomjegyzék */}
        {article.sections && article.sections.length > 2 && (
          <div className="rounded-2xl border border-soft-border p-4 sm:p-6 mb-8 sm:mb-10 bg-sandstone">
            <h2 className="font-bold text-deep-purple mb-3 text-sm uppercase tracking-wide">Tartalomjegyzék</h2>
            <ol className="space-y-2">
              {article.sections.map((s, i) => (
                <li key={i}>
                  <a href={`#section-${i}`}
                    className="text-sm text-muted-foreground hover:text-pulse-orange transition-colors flex items-start gap-2">
                    <span className="font-semibold text-pulse-orange shrink-0">{i + 1}.</span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Szekciók */}
        {article.sections && article.sections.map((section, i) => (
          <section key={i} id={`section-${i}`} className="mb-10 scroll-mt-20">
            <h2 className="text-xl md:text-2xl font-black text-deep-purple mb-4 leading-snug">{section.heading}</h2>
            <div className="prose prose-base max-w-none text-graphite leading-relaxed space-y-4">
              {section.content.split('\n\n').map((para, pi) => {
                if (para.startsWith('**') && para.endsWith('**') && para.split('\n').length === 1) {
                  return <p key={pi} className="font-bold text-deep-purple">{para.replace(/\*\*/g, '')}</p>;
                }
                if (para.includes('\n- ')) {
                  const [intro, ...items] = para.split('\n- ');
                  return (
                    <div key={pi}>
                      {intro && <p className="mb-2">{renderBold(intro)}</p>}
                      <ul className="space-y-2 ml-4">
                        {items.map((item, ii) => (
                          <li key={ii} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-pulse-orange mt-2 shrink-0" />
                            <span>{renderBold(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }
                if (para.startsWith('- ')) {
                  const items = para.split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2));
                  return (
                    <ul key={pi} className="space-y-2 ml-4">
                      {items.map((item, ii) => (
                        <li key={ii} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-pulse-orange mt-2 shrink-0" />
                          <span>{renderBold(item)}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (para.match(/^\d+\./)) {
                  const items = para.split('\n').filter(Boolean);
                  return (
                    <ol key={pi} className="space-y-2 ml-4 list-decimal">
                      {items.map((item, ii) => (
                        <li key={ii} className="ml-2">{renderBold(item.replace(/^\d+\.\s*/, ''))}</li>
                      ))}
                    </ol>
                  );
                }
                return <p key={pi}>{renderBold(para)}</p>;
              })}
            </div>

            {/* Szekció képe (ha van) */}
            {section.image && (
              <div className="mt-6">
                <ArticleContentImage
                  src={section.image.url}
                  alt={section.image.alt}
                  aspectRatio={section.image.aspectRatio || '4:3'}
                  index={i}
                />
              </div>
            )}

            {/* Fun fact a szekció után (ha van) */}
            {funFacts[i] && (
              <FunFactCard title={funFacts[i].title} text={funFacts[i].text} />
            )}
          </section>
        ))}

        {/* Infografika / checklist kép */}
        {infographic && (
          <div className="my-10">
            <ArticleContentImage
              src={infographic.url}
              alt={infographic.alt}
              aspectRatio={infographic.aspectRatio || '1:1'}
              index={99}
              isInfographic
            />
          </div>
        )}

        {/* HTML-alapú infografika (képhelyett) */}
        {article.htmlInfographic && (
          <HtmlInfographic type={article.htmlInfographic} />
        )}

        {/* Gyakorlati lépések / checklist */}
        {checklist && checklist.items && checklist.items.length > 0 && (
          <div className="my-10 rounded-2xl border border-soft-border p-6 bg-gradient-to-b from-white to-warm-pearl/30">
            <h3 className="text-lg font-black text-deep-purple mb-4 flex items-center gap-2">
              <ListChecks className="w-5 h-5" /> {checklist.title || 'Ezt próbáld ki ma'}
            </h3>
            <div className="space-y-3">
              {checklist.items.map((item, i) => (
                <ChecklistItem key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* CTA banner */}
        {article.cta && (
          <ArticleCTA
            title={article.cta.text}
            text={article.cta.subtitle}
            buttons={article.cta.buttons || (article.cta.link ? [{ link: article.cta.link, label: article.cta.label }] : [])}
          />
        )}

        {/* Kapcsolódó DTT ajánlatok */}
        {relatedOfferings.length > 0 && (
          <RelatedTrainingCards offerings={relatedOfferings} />
        )}

        {/* Facebook megosztáshoz poszt szöveg */}
        {fbPost && (
          <SocialPostCopyBlock postText={fbPost} articleUrl={canonicalUrl} />
        )}

      </div>

      {/* Kapcsolódó cikkek */}
      {related.length > 0 && (
        <section className="bg-sandstone py-14 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl font-black text-deep-purple mb-6">Kapcsolódó cikkek</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map(a => <RelatedCard key={a.id} article={a} />)}
            </div>
          </div>
        </section>
      )}

      {/* Záró CTA */}
      <section className="py-16 px-4 text-center" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Nemcsak olvasnál, hanem tanulnál is?</h2>
        <p className="text-white/60 max-w-xl mx-auto mb-8">A Digitális TudásTér tanfolyamain személyes segítséggel sajátítod el a digitális eszközöket.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/tanfolyamok"
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-xl text-white font-bold text-sm sm:text-base"
            style={{ background: '#F97316', boxShadow: '0 6px 24px rgba(249,115,22,0.4)' }}>
            Megnézem a tanfolyamokat <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
          <Link to="/tudastar"
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/12 transition-colors text-sm sm:text-base">
            <ArrowLeft className="w-4 h-4" /> Vissza a Tudástárhoz
          </Link>
        </div>
      </section>
    </div>
  );
}

// Checklist elem - kipipálódik görgetésre
function ChecklistItem({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? {} : { opacity: 0, x: -10 }}
      animate={inView && !prefersReduced ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="flex items-start gap-3"
    >
      <motion.div
        initial={prefersReduced ? {} : { scale: 0 }}
        animate={inView && !prefersReduced ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay: index * 0.08 + 0.1, type: 'spring', stiffness: 200 }}
      >
        <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
      </motion.div>
      <span className="text-graphite/80 text-sm leading-relaxed">{item}</span>
    </motion.div>
  );
}

// **bold** markdown inline renderelés
function renderBold(text) {
  if (!text.includes('**')) return text;
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-semibold text-deep-purple">{part}</strong> : part);
}