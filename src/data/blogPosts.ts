import type { Bilingual, Language } from '@/lib/i18n/types'
import type { BlogIllustrationVariant } from '@/components/ui/BlogIllustration'
import metaPixelCover from '@/assets/blog/meta-pixel-device-conversions-dallas-cover.webp'
import metaPixelExtraTally from '@/assets/blog/meta-pixel-device-conversions-dallas-extra-tally.webp'
import metaPixelOwnLedger from '@/assets/blog/meta-pixel-device-conversions-dallas-own-ledger.webp'
import gbpWebsiteLinkCover from '@/assets/blog/gbp-missing-website-link-dallas-cover.webp'
import gbpWebsiteLinkEmptyField from '@/assets/blog/gbp-missing-website-link-dallas-empty-field.webp'
import gbpWebsiteLinkClickPath from '@/assets/blog/gbp-missing-website-link-dallas-click-path.webp'
import trafficNoLeadsCover from '@/assets/blog/traffic-no-leads-cover.webp'
import trafficNoLeadsClarity from '@/assets/blog/traffic-no-leads-clarity.webp'
import trafficNoLeadsProof from '@/assets/blog/traffic-no-leads-proof.webp'
import localSeoCover from '@/assets/blog/local-seo-cover.webp'
import localSeoProfile from '@/assets/blog/local-seo-profile.webp'
import localSeoReviews from '@/assets/blog/local-seo-reviews.webp'
import aiLocalPickCover from '@/assets/blog/ai-one-recommendation-dallas-cover.webp'
import aiLocalPickStorefront from '@/assets/blog/ai-one-recommendation-dallas-one-glowing-storefront.webp'
import aiLocalPickBeacon from '@/assets/blog/ai-one-recommendation-dallas-profile-lighthouse-beacon.webp'
import missedCallsCover from '@/assets/blog/missed-calls-lost-jobs-dfw-cover.webp'
import missedCallsLeakTracking from '@/assets/blog/missed-calls-lost-jobs-dfw-leak-tracking.webp'
import missedCallsUnifiedInbox from '@/assets/blog/missed-calls-lost-jobs-dfw-unified-inbox.webp'
import googleAdsCover from '@/assets/blog/google-ads-target-overperformance-dallas-cover.webp'
import googleAdsBudgetAudit from '@/assets/blog/google-ads-target-overperformance-dallas-budget-limited-audit.webp'
import googleAdsDeliberateReset from '@/assets/blog/google-ads-target-overperformance-dallas-deliberate-reset.webp'
import medSpaNoShowCover from '@/assets/blog/med-spa-no-show-leads-dallas-cover.webp'
import medSpaNoShowSpeedToLead from '@/assets/blog/med-spa-no-show-leads-dallas-speed-to-lead.webp'
import medSpaNoShowReminderSequence from '@/assets/blog/med-spa-no-show-leads-dallas-reminder-sequence.webp'
import socialSearchDemandCover from '@/assets/blog/social-search-demand-dallas-cover.webp'
import socialSearchDemandPlatformBridge from '@/assets/blog/social-search-demand-dallas-platform-bridge.webp'
import socialSearchDemandTopicSignal from '@/assets/blog/social-search-demand-dallas-topic-signal.webp'
import dormantClientListCover from '@/assets/blog/dormant-client-list-dallas-cover.webp'
import dormantClientListConsolidate from '@/assets/blog/dormant-client-list-dallas-consolidate-list.webp'
import dormantClientListReactivation from '@/assets/blog/dormant-client-list-dallas-reactivation-signal.webp'
import googleAdsLangCover from '@/assets/blog/google-ads-language-targeting-dallas-cover.webp'
import googleAdsLangAdCopyAudit from '@/assets/blog/google-ads-language-targeting-dallas-ad-copy-audit.webp'
import googleAdsLangLandingMirror from '@/assets/blog/google-ads-language-targeting-dallas-landing-page-mirror.webp'
import outdatedGoogleProfileCover from '@/assets/blog/outdated-google-profile-dfw-cover.webp'
import outdatedGoogleProfileDuplicateListings from '@/assets/blog/outdated-google-profile-dfw-duplicate-listings.webp'
import outdatedGoogleProfileNapAlignment from '@/assets/blog/outdated-google-profile-dfw-nap-alignment.webp'
import googlePostsViewCountsCover from '@/assets/blog/google-posts-view-counts-dallas-cover.webp'
import googlePostsViewCountsPostGetsANumber from '@/assets/blog/google-posts-view-counts-dallas-post-gets-a-number.webp'
import googlePostsViewCountsAbTestComparison from '@/assets/blog/google-posts-view-counts-dallas-ab-test-comparison.webp'
import singlePlatformDependencyCover from '@/assets/blog/single-platform-dependency-dfw-cover.webp'
import singlePlatformDependencyAdminAudit from '@/assets/blog/single-platform-dependency-dfw-admin-access-audit.webp'
import singlePlatformDependencyLighthouse from '@/assets/blog/single-platform-dependency-dfw-owned-anchor-lighthouse.webp'
import metaCreatorHubCover from '@/assets/blog/meta-creator-hub-dallas-cover.webp'
import metaCreatorHubDiscoveryFilter from '@/assets/blog/meta-creator-hub-dallas-creator-discovery-filter.webp'
import metaCreatorHubTimeBoxedPermission from '@/assets/blog/meta-creator-hub-dallas-time-boxed-permission.webp'
import afterHoursBookingCover from '@/assets/blog/after-hours-booking-dfw-cover.webp'
import afterHoursBookingSortingStandardCustom from '@/assets/blog/after-hours-booking-dfw-sorting-standard-custom.webp'
import afterHoursBookingDepositLocksSlot from '@/assets/blog/after-hours-booking-dfw-deposit-locks-slot.webp'
import aiModeSearchConsoleCover from '@/assets/blog/ai-mode-search-console-dallas-cover.webp'
import aiModeSearchConsoleNoiseFilter from '@/assets/blog/ai-mode-search-console-dallas-noise-filter.webp'
import aiModeSearchConsoleQuestionToFaq from '@/assets/blog/ai-mode-search-console-dallas-question-to-faq.webp'
import reviewsStuckOnGoogleCover from '@/assets/blog/reviews-stuck-on-google-dallas-cover.webp'
import reviewsStuckOnGoogleProofBesideButton from '@/assets/blog/reviews-stuck-on-google-dallas-proof-beside-button.webp'
import reviewsStuckOnGoogleOneProofManyPlaces from '@/assets/blog/reviews-stuck-on-google-dallas-one-proof-many-places.webp'
import aiFanOutCover from '@/assets/blog/ai-fan-out-queries-dallas-cover.webp'
import aiFanOutOnePromptManySearches from '@/assets/blog/ai-fan-out-queries-dallas-one-prompt-many-searches.webp'
import aiFanOutOnePageOneDecision from '@/assets/blog/ai-fan-out-queries-dallas-one-page-one-decision.webp'
import callForPriceCover from '@/assets/blog/call-for-price-lost-leads-dallas-cover.webp'
import callForPriceRangeBridge from '@/assets/blog/call-for-price-lost-leads-dallas-range-bridge.webp'
import callForPriceQuoteSteps from '@/assets/blog/call-for-price-lost-leads-dallas-quote-steps.webp'
import lsaPmaxCover from '@/assets/blog/local-services-ads-performance-max-dallas-cover.webp'
import lsaPmaxRealJobSignal from '@/assets/blog/local-services-ads-performance-max-dallas-real-job-signal.webp'
import lsaPmaxLeadFilter from '@/assets/blog/local-services-ads-performance-max-dallas-lead-filter.webp'
import linkBioCover from '@/assets/blog/link-in-bio-no-inquiries-dallas-cover.webp'
import linkBioDeadEnd from '@/assets/blog/link-in-bio-no-inquiries-dallas-dead-end.webp'
import linkBioOnePath from '@/assets/blog/link-in-bio-no-inquiries-dallas-one-path.webp'

import oneServiceCover from '@/assets/blog/website-shows-one-service-dallas-cover.webp'
import oneServiceAllLines from '@/assets/blog/website-shows-one-service-dallas-all-lines-first-screen.webp'
import oneServiceDoors from '@/assets/blog/website-shows-one-service-dallas-one-door-per-service.webp'
import adobeChatCover from '@/assets/blog/adobe-ai-chat-promo-design-dallas-cover.webp'
import adobeChatFiveStyles from '@/assets/blog/adobe-ai-chat-promo-design-dallas-five-styles-one-business.webp'
import adobeChatMasterVersions from '@/assets/blog/adobe-ai-chat-promo-design-dallas-one-master-many-versions.webp'

export type BlogCategory = 'web-conversion' | 'digital-marketing' | 'design' | 'case-notes'

/**
 * Body block model. `text` on paragraph/heading/quote may contain `**bold**`
 * markup — BlogPost.tsx renders it as inline emphasis. Bold spans always wrap
 * an exact substring of the original prose, so the rendered copy in either
 * language never changes, only its styling.
 */
export type BlogBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'quote'; text: string }
  /**
   * `src` (a bundler-imported asset) wins when present; otherwise the
   * `variant` vector illustration renders, so posts work before real
   * photography exists. `alt` is required alongside `src` for accessibility —
   * the illustrations are decorative and stay aria-hidden.
   */
  | { kind: 'image'; variant: BlogIllustrationVariant; caption: string; src?: string; alt?: string }

/**
 * Bylines are shared, not repeated per post. Add a key here and reference it
 * by id from a post's `author` field.
 */
export const AUTHORS = {
  hisbelis: {
    name: 'Hisbelis Vargas',
    role: { en: 'Founder · Astratta Agency', es: 'Astratta Agency' } satisfies Bilingual<string>,
  },
} as const

import pmaxVideoCover from '@/assets/blog/pmax-video-auto-resize-dallas-cover.webp'
import pmaxVideoMaster from '@/assets/blog/pmax-video-auto-resize-dallas-master-video.webp'
import pmaxVideoFrameCheck from '@/assets/blog/pmax-video-auto-resize-dallas-frame-check.webp'
import autoPromoCover from '@/assets/blog/google-ads-auto-promotions-dallas-cover.webp'
import autoPromoPageOffer from '@/assets/blog/google-ads-auto-promotions-dallas-page-offer-source.webp'
import autoPromoSwitch from '@/assets/blog/google-ads-auto-promotions-dallas-account-switch.webp'
import bilingualSiteCover from '@/assets/blog/bilingual-customers-one-language-dallas-cover.webp'
import bilingualSiteSecondDoor from '@/assets/blog/bilingual-customers-one-language-dallas-second-door.webp'
import bilingualSiteQueryCount from '@/assets/blog/bilingual-customers-one-language-dallas-query-count.webp'
import productPhotosCover from '@/assets/blog/product-photos-no-reach-dallas-cover.webp'
import productPhotosStillCatalog from '@/assets/blog/product-photos-no-reach-dallas-still-catalog.webp'
import productPhotosShareRipple from '@/assets/blog/product-photos-no-reach-dallas-share-ripple.webp'
import oldDomainCover from '@/assets/blog/old-domain-template-site-dallas-cover.webp'
import oldDomainOneAddress from '@/assets/blog/old-domain-template-site-dallas-one-address.webp'
import oldDomainRealFingerprint from '@/assets/blog/old-domain-template-site-dallas-real-fingerprint.webp'
export type AuthorId = keyof typeof AUTHORS

export type ResolvedAuthor = { name: string; role: string }

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: BlogCategory
  publishedAt: string // ISO date, e.g. "2026-07-29"
  readingTime: string
  coverGradient: string
  coverVariant: BlogIllustrationVariant
  coverImage?: string
  coverAlt?: string
  author: ResolvedAuthor
  metaTitle: string
  metaDescription: string
  body: BlogBlock[]
}

export type BlogPostSource = {
  slug: Bilingual<string>
  title: Bilingual<string>
  excerpt: Bilingual<string>
  category: BlogCategory
  publishedAt: string
  readingTime: Bilingual<string>
  coverGradient: string
  coverVariant: BlogIllustrationVariant
  /** Real cover art; falls back to the `coverVariant` illustration when absent. */
  coverImage?: string
  coverAlt?: Bilingual<string>
  author: AuthorId
  metaTitle: Bilingual<string>
  metaDescription: Bilingual<string>
  body: Bilingual<BlogBlock[]>
}

export function resolveBlogPost(source: BlogPostSource, language: Language): BlogPost {
  return {
    slug: source.slug[language],
    title: source.title[language],
    excerpt: source.excerpt[language],
    category: source.category,
    publishedAt: source.publishedAt,
    readingTime: source.readingTime[language],
    coverGradient: source.coverGradient,
    coverVariant: source.coverVariant,
    coverImage: source.coverImage,
    coverAlt: source.coverAlt?.[language],
    author: { name: AUTHORS[source.author].name, role: AUTHORS[source.author].role[language] },
    metaTitle: source.metaTitle[language],
    metaDescription: source.metaDescription[language],
    body: source.body[language],
  }
}

export function resolveBlogPosts(sources: BlogPostSource[], language: Language): BlogPost[] {
  return sources.map((source) => resolveBlogPost(source, language))
}

export const BLOG_CATEGORIES: { value: BlogCategory; label: Bilingual<string> }[] = [
  { value: 'web-conversion', label: { en: 'Web & Conversion', es: 'Web y Conversión' } },
  { value: 'digital-marketing', label: { en: 'Digital Marketing', es: 'Marketing Digital' } },
  { value: 'design', label: { en: 'Design', es: 'Diseño' } },
  { value: 'case-notes', label: { en: 'Case Notes', es: 'Notas de Casos' } },
]

export function categoryLabel(category: BlogCategory, language: Language): string {
  return BLOG_CATEGORIES.find((c) => c.value === category)?.label[language] ?? category
}

export const BLOG_POSTS: BlogPostSource[] = [
  {
    slug: { en: 'traffic-no-leads-dallas', es: 'trafico-sin-leads-dallas' },
    title: {
      en: 'Your Dallas business gets traffic but no leads — here’s why',
      es: 'Tu negocio en Dallas recibe tráfico pero no leads — aquí está el porqué',
    },
    excerpt: {
      en: 'Visitors aren’t the problem. Most Dallas–Fort Worth sites we audit get real traffic and still convert under 1%. The gap is almost always one of three things.',
      es: 'Los visitantes no son el problema. La mayoría de los sitios de Dallas–Fort Worth que auditamos reciben tráfico real y aun así convierten menos del 1%. La brecha casi siempre es una de tres cosas.',
    },
    category: 'web-conversion',
    publishedAt: '2026-07-22',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: trafficNoLeadsCover,
    coverAlt: {
      en: 'Visitor dots streaming into a browser window, with only a few passing through into a nearly empty funnel below.',
      es: 'Puntos de visitantes entrando a una ventana de navegador; solo unos pocos pasan a un embudo casi vacío debajo.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Traffic but No Leads? 3 Reasons Your Dallas Site Isn’t Converting | Astratta',
      es: '¿Tráfico pero Sin Leads? 3 Razones por las que tu Sitio en Dallas no Convierte | Astratta',
    },
    metaDescription: {
      en: 'Most Dallas–Fort Worth websites we audit get real traffic and still convert under 1%. Here are the three most common reasons why, and how to fix each one.',
      es: 'La mayoría de los sitios web de Dallas–Fort Worth que auditamos reciben tráfico real y aun así convierten menos del 1%. Aquí están las tres razones más comunes, y cómo arreglar cada una.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'We hear the same sentence in almost every discovery call: "we get visitors, they just don’t do anything." **It’s rarely a traffic problem.** When we audit a Dallas–Fort Worth site with decent traffic and a conversion rate under 1%, the cause is almost always one of three things — and none of them require more ad spend to fix.',
        },
        { kind: 'heading', text: '1. The homepage explains the company, not the offer' },
        {
          kind: 'paragraph',
          text: 'The first is a homepage that explains the company instead of the offer. "Family-owned since 2004" and "quality you can trust" tell a visitor nothing about what happens if they click the button. **The homepage has about five seconds to answer one question: what do I get, and what do I do next?** If a stranger can’t answer that from the hero section alone, everything below it is wasted.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'A homepage has about five seconds to answer: what do I get, and what do I do next?',
          src: trafficNoLeadsClarity,
          alt: 'A browser window showing one headline, one supporting line and a single orange call-to-action button, beside a stopwatch.',
        },
        { kind: 'heading', text: '2. One generic CTA is doing three jobs' },
        {
          kind: 'paragraph',
          text: 'The second is a single, generic call to action doing three jobs at once. "Contact us" is being asked to serve the visitor who’s ready to buy today, the one who wants a quote first, and the one who’s still comparing options — and it serves none of them well. **Every stage of intent needs its own next step**: a fast quote path for the ready buyer, a lower-commitment option (a free audit, a downloadable guide) for the visitor still deciding.',
        },
        { kind: 'heading', text: '3. The proof is generic — or missing entirely' },
        {
          kind: 'paragraph',
          text: 'The third, and the one we see most in industrial and service businesses around DFW, is proof that’s generic or missing entirely. "10+ years of experience" is a claim. A before/after, a number tied to a real project, or a two-line quote from an actual client is proof. **Visitors don’t act on claims from a stranger — they act on evidence that people like them got a result.**',
        },
        {
          kind: 'quote',
          text: 'Visitors don’t act on claims from a stranger — they act on evidence that people like them got a result.',
        },
        {
          kind: 'image',
          variant: 'proof',
          caption: 'A before/after or a real client quote does more work than any trust badge.',
          src: trafficNoLeadsProof,
          alt: 'A customer testimonial card next to a rising bar chart, with generic trust badges tipped over beside them.',
        },
        {
          kind: 'paragraph',
          text: 'None of these are redesign-scale problems. They’re usually fixable in the existing layout: rewrite the hero to lead with the outcome, split the CTA by intent, and swap vague trust language for one real number or quote per section. [Take the free Growth Score](/growth-score) — twelve questions that tell you which stage your business is in and where the biggest gaps are, not a 40-page report you’ll never open.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Escuchamos la misma frase en casi todas las llamadas iniciales: "tenemos visitantes, simplemente no hacen nada." **Rara vez es un problema de tráfico.** Cuando auditamos un sitio de Dallas–Fort Worth con tráfico decente y una tasa de conversión menor al 1%, la causa casi siempre es una de tres cosas — y ninguna requiere más inversión publicitaria para arreglarse.',
        },
        { kind: 'heading', text: '1. La página de inicio explica la empresa, no la oferta' },
        {
          kind: 'paragraph',
          text: 'La primera es una página de inicio que explica la empresa en lugar de la oferta. "Familiar desde 2004" y "calidad en la que puedes confiar" no le dicen nada al visitante sobre qué pasa si hace clic en el botón. **La página de inicio tiene unos cinco segundos para responder una pregunta: ¿qué obtengo, y qué hago después?** Si un desconocido no puede responder eso solo con la sección principal, todo lo que sigue se desperdicia.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'La página de inicio tiene unos cinco segundos para responder: ¿qué obtengo, y qué hago después?',
          src: trafficNoLeadsClarity,
          alt: 'Una ventana de navegador con un titular, una línea de apoyo y un solo botón naranja de llamada a la acción, junto a un cronómetro.',
        },
        { kind: 'heading', text: '2. Un solo CTA genérico haciendo tres trabajos' },
        {
          kind: 'paragraph',
          text: 'La segunda es una sola llamada a la acción genérica haciendo tres trabajos a la vez. "Contáctanos" tiene que servir al visitante que está listo para comprar hoy, al que quiere una cotización primero, y al que todavía está comparando opciones — y no sirve bien a ninguno de los tres. **Cada etapa de intención necesita su propio siguiente paso**: una ruta rápida de cotización para el comprador listo, una opción de menor compromiso (una auditoría gratuita, una guía descargable) para el visitante que todavía está decidiendo.',
        },
        { kind: 'heading', text: '3. La prueba es genérica — o no existe' },
        {
          kind: 'paragraph',
          text: 'La tercera, y la que más vemos en negocios industriales y de servicios en DFW, es prueba genérica o completamente ausente. "Más de 10 años de experiencia" es una afirmación. Un antes/después, un número ligado a un proyecto real, o una cita de dos líneas de un cliente real es prueba. **Los visitantes no actúan por afirmaciones de un desconocido — actúan por evidencia de que gente como ellos obtuvo un resultado.**',
        },
        {
          kind: 'quote',
          text: 'Los visitantes no actúan por afirmaciones de un desconocido — actúan por evidencia de que gente como ellos obtuvo un resultado.',
        },
        {
          kind: 'image',
          variant: 'proof',
          caption: 'Un antes/después o la cita real de un cliente pesa más que cualquier sello de confianza.',
          src: trafficNoLeadsProof,
          alt: 'Una tarjeta de testimonio junto a un gráfico de barras ascendente, con sellos de confianza genéricos volcados al lado.',
        },
        {
          kind: 'paragraph',
          text: 'Ninguno de estos son problemas a escala de rediseño. Usualmente se pueden arreglar en el diseño existente: reescribir la sección principal para liderar con el resultado, dividir el CTA por intención, y cambiar el lenguaje de confianza vago por un número o cita real por sección. [Haz el Growth Score gratis](/growth-score) — doce preguntas que te dicen en qué etapa está tu negocio y dónde están las fugas más grandes, no un reporte de 40 páginas que nunca abrirás.',
        },
      ],
    },
  },
  {
    slug: { en: 'local-seo-checklist-dfw', es: 'checklist-seo-local-dfw' },
    title: {
      en: 'The local SEO checklist we run before touching a single ad dollar',
      es: 'El checklist de SEO local que revisamos antes de tocar un solo dólar en anuncios',
    },
    excerpt: {
      en: 'Before we ever recommend paid ads to a Dallas–Fort Worth client, we check these six things. Most businesses are leaving free, high-intent traffic on the table.',
      es: 'Antes de recomendar anuncios pagados a un cliente de Dallas–Fort Worth, revisamos estas seis cosas. La mayoría de los negocios están dejando pasar tráfico gratuito y de alta intención.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-07-15',
    readingTime: { en: '6 min read', es: '6 min de lectura' },
    coverGradient: 'from-secondary/20 to-primary/20',
    coverVariant: 'checklist',
    coverImage: localSeoCover,
    coverAlt: {
      en: 'A map pin standing on a street grid beside a checklist card with three orange check marks.',
      es: 'Un marcador de mapa sobre una cuadrícula de calles junto a una tarjeta de lista con tres marcas naranjas.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Local SEO Checklist for Dallas–Fort Worth Businesses | Astratta Agency',
      es: 'Checklist de SEO Local para Negocios de Dallas–Fort Worth | Astratta Agency',
    },
    metaDescription: {
      en: 'Before recommending paid ads, we run this six-point local SEO checklist for every Dallas–Fort Worth client. Most are leaving free, high-intent traffic on the table.',
      es: 'Antes de recomendar anuncios pagados, revisamos este checklist de SEO local de seis puntos con cada cliente de Dallas–Fort Worth. La mayoría deja pasar tráfico gratuito y de alta intención.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Paid ads are the fastest way to spend money before you’ve fixed the things that make ads work. Before we ever turn on a campaign for a Dallas–Fort Worth client, we run through **six checks** — most of which cost nothing and take an afternoon.',
        },
        { kind: 'heading', text: '1. Is the Google Business Profile actually complete?' },
        {
          kind: 'paragraph',
          text: 'First: is the Google Business Profile actually complete? Not just claimed — complete. Correct category, service area set to the real coverage zone (not just "Dallas"), hours that match reality, and at least five recent photos. **An incomplete profile is invisible in the map pack**, which is where most "near me" searches convert.',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'An incomplete profile is invisible in the map pack — where most "near me" searches convert.',
          src: localSeoProfile,
          alt: 'Three stacked map listings: the two complete ones carry an orange check badge, the incomplete one below is greyed out and empty.',
        },
        { kind: 'heading', text: '2. Is your NAP identical everywhere?' },
        {
          kind: 'paragraph',
          text: 'Second: is NAP (name, address, phone) identical everywhere — website footer, Google profile, Yelp, Facebook, industry directories? Inconsistent formatting ("St." vs "Street", different phone formats) quietly tells Google these might be different businesses, which **weakens local rankings more than most owners realize**.',
        },
        { kind: 'heading', text: '3. Does every service area have its own page?' },
        {
          kind: 'paragraph',
          text: 'Third: does the site have a page for each service area, not just one generic "our services" page? A roofer serving Dallas, Plano, and Frisco needs distinct, genuinely useful pages for each — not the same content with the city name swapped, **which Google discounts**.',
        },
        { kind: 'heading', text: '4. Are reviews recent, not just numerous?' },
        {
          kind: 'paragraph',
          text: 'Fourth: reviews. Not just count — recency and response rate. A profile with 40 reviews from 2022 reads worse to both Google and buyers than one with 15 reviews from the last three months, all with owner responses. We tell every client: **ask for a review at the moment of highest satisfaction**, not in a bulk email six months later.',
        },
        {
          kind: 'quote',
          text: 'Ask for a review at the moment of highest satisfaction, not in a bulk email six months later.',
        },
        {
          kind: 'image',
          variant: 'reviews',
          caption: 'Recency and response rate matter more to buyers than raw review count.',
          src: localSeoReviews,
          alt: 'Two review cards, the front one with five orange stars and an owner reply bubble, next to a clock.',
        },
        { kind: 'heading', text: '5–6. Page speed and schema markup' },
        {
          kind: 'paragraph',
          text: 'Fifth and sixth are technical: page speed on mobile (most DFW searches are on a phone, in a parking lot, comparing three competitors) and a working schema markup for LocalBusiness so Google can actually parse what you do and where. Skip these and you’re paying for ads to send traffic to a page that **was already losing the organic race**.',
        },
        {
          kind: 'paragraph',
          text: 'Fix these six first. They’re free, they compound, and they make every dollar you eventually put into ads work harder because **the foundation underneath it isn’t broken**.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Los anuncios pagados son la forma más rápida de gastar dinero antes de haber arreglado las cosas que hacen que los anuncios funcionen. Antes de activar una campaña para un cliente de Dallas–Fort Worth, revisamos **seis puntos** — la mayoría no cuestan nada y toman una tarde.',
        },
        { kind: 'heading', text: '1. ¿El Google Business Profile está realmente completo?' },
        {
          kind: 'paragraph',
          text: 'Primero: ¿el Google Business Profile está realmente completo? No solo reclamado — completo. Categoría correcta, área de servicio configurada a la zona de cobertura real (no solo "Dallas"), horarios que coinciden con la realidad, y al menos cinco fotos recientes. **Un perfil incompleto es invisible en el mapa de resultados**, que es donde convierte la mayoría de las búsquedas "cerca de mí".',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'Un perfil incompleto es invisible en el mapa de resultados — donde convierte la mayoría de las búsquedas "cerca de mí".',
          src: localSeoProfile,
          alt: 'Tres fichas de mapa apiladas: las dos completas llevan una insignia naranja; la incompleta, abajo, aparece en gris y vacía.',
        },
        { kind: 'heading', text: '2. ¿Tu NAP es idéntico en todas partes?' },
        {
          kind: 'paragraph',
          text: 'Segundo: ¿el NAP (nombre, dirección, teléfono) es idéntico en todas partes — pie de página del sitio, perfil de Google, Yelp, Facebook, directorios de la industria? El formato inconsistente ("Calle" vs "Cll.", diferentes formatos de teléfono) le dice silenciosamente a Google que podrían ser negocios diferentes, lo cual **debilita el posicionamiento local más de lo que la mayoría de los dueños se dan cuenta**.',
        },
        { kind: 'heading', text: '3. ¿Cada área de servicio tiene su propia página?' },
        {
          kind: 'paragraph',
          text: '¿Tercero: el sitio tiene una página para cada área de servicio, no solo una página genérica de "nuestros servicios"? Un techador que atiende Dallas, Plano y Frisco necesita páginas distintas y genuinamente útiles para cada una — no el mismo contenido con el nombre de la ciudad cambiado, **que Google penaliza**.',
        },
        { kind: 'heading', text: '4. ¿Las reseñas son recientes, no solo numerosas?' },
        {
          kind: 'paragraph',
          text: 'Cuarto: reseñas. No solo la cantidad — la frecuencia y la tasa de respuesta. Un perfil con 40 reseñas de 2022 se ve peor tanto para Google como para los compradores que uno con 15 reseñas de los últimos tres meses, todas con respuestas del dueño. Le decimos a cada cliente: **pide una reseña en el momento de mayor satisfacción**, no en un correo masivo seis meses después.',
        },
        {
          kind: 'quote',
          text: 'Pide una reseña en el momento de mayor satisfacción, no en un correo masivo seis meses después.',
        },
        {
          kind: 'image',
          variant: 'reviews',
          caption: 'La frecuencia y la tasa de respuesta importan más a los compradores que la cantidad de reseñas.',
          src: localSeoReviews,
          alt: 'Dos tarjetas de reseña; la del frente con cinco estrellas naranjas y una burbuja de respuesta, junto a un reloj.',
        },
        { kind: 'heading', text: '5–6. Velocidad de página y schema markup' },
        {
          kind: 'paragraph',
          text: 'Quinto y sexto son técnicos: velocidad de la página en móvil (la mayoría de las búsquedas en DFW son desde un teléfono, en un estacionamiento, comparando tres competidores) y un marcado schema funcional para LocalBusiness para que Google pueda realmente entender qué haces y dónde. Sáltate estos y estarás pagando anuncios para enviar tráfico a una página que **ya estaba perdiendo la carrera orgánica**.',
        },
        {
          kind: 'paragraph',
          text: 'Arregla estos seis primero. Son gratis, se acumulan, y hacen que cada dólar que eventualmente pongas en anuncios rinda más porque **la base debajo no está rota**.',
        },
      ],
    },
  },
  {
    slug: { en: 'ai-one-recommendation-dallas', es: 'ia-una-sola-recomendacion-dallas' },
    title: {
      en: 'AI now recommends one local business in Dallas — is it yours?',
      es: 'La IA ya recomienda un solo negocio en Dallas — ¿eres tú?',
    },
    excerpt: {
      en: 'AI assistants now pick one local business to recommend, not ten. Here’s what to check this week so a Dallas–Fort Worth customer’s AI answer is you, not a competitor.',
      es: 'Los asistentes de IA ya eligen un solo negocio local para recomendar, no diez. Esto es lo que debes revisar esta semana para que esa respuesta sea tu negocio y no el de la competencia.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-08-18',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: aiLocalPickCover,
    coverAlt: {
      en: 'A single spotlight beam cutting across a city grid of identical grey buildings, illuminating just one of them while a small AI chat icon floats above.',
      es: 'Un solo haz de luz que atraviesa una cuadrícula de edificios grises idénticos, iluminando solo uno, con un pequeño ícono de chat de IA flotando arriba.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'AI Now Recommends One Local Business in Dallas | Astratta',
      es: 'La IA ya elige un solo negocio local en Dallas | Astratta',
    },
    metaDescription: {
      en: 'AI assistants like ChatGPT and Google now name one local business per search instead of listing ten. What Dallas–Fort Worth businesses should check this week.',
      es: 'Los asistentes de IA ya recomiendan un solo negocio local por búsqueda, no diez opciones. Qué debe revisar tu negocio en Dallas-Fort Worth esta semana.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Search engines just changed who gets recommended to your next customer, and the shift is expensive to ignore if you run a business in Dallas–Fort Worth. Over the past few weeks, AI assistants — Google’s AI Overviews, ChatGPT, and similar tools — have moved from listing ten businesses for a local search to naming one. Search Engine Journal is calling the shift “Local 5.0”: the point where an AI reads a business’s reviews, its Google Business Profile, and its website, then **tells the person which business to call, instead of handing them a page of links to compare on their own**.',
        },
        {
          kind: 'paragraph',
          text: 'This isn’t a future feature. It’s already live in the tools DFW customers use today when they type “best [service] near me” into their phone. The AI doesn’t rank ten options for someone to click through one by one — it picks one and states it as settled fact. Brand mentions, and how confidently an AI can describe what a business actually does, have quietly become as important as ranking position. **For a growing share of local searches, there’s no results page to rank in — there’s just the AI’s one answer.**',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'The AI already compares every option in private — the customer only ever sees the one it picked.',
          src: aiLocalPickStorefront,
          alt: 'One glowing storefront icon standing out in a row of identical grey storefronts, with a beam of light from a chat bubble pointing at it.',
        },
        { kind: 'heading', text: 'Why this matters for service businesses in DFW' },
        {
          kind: 'paragraph',
          text: 'For a med spa, a roofer, or a restaurant competing across the Metroplex, this changes the actual mechanics of getting found. A customer used to see a business next to nine competitors and choose based on price, distance, or a photo that caught their eye. Now the AI runs that comparison privately, before the customer ever sees a list, and hands them one name — confident, final, no runner-up mentioned. If the AI has enough clear, consistent information to make that call, that one name is the business. If it doesn’t — if the profile is thin, the reviews are generic, or the site never answers the specific question a customer actually asked — the AI will still answer confidently. It will just recommend whoever it understood better, even when that competitor is objectively worse. **The businesses that lose the most here are the ones whose actual information online is thin, outdated, or inconsistent — which has nothing to do with how much they spend on marketing.** Here’s what to check this week, in order.',
        },
        { kind: 'heading', text: '1. Answer the specific question, not the keyword' },
        {
          kind: 'paragraph',
          text: 'Most local pages are still written for keywords — “best roofer in Plano” — instead of the actual question a customer types into an AI chat, something closer to “who fixes hail damage on a metal roof near Plano without a six-week wait.” **AI assistants reward specificity they can quote directly, not a page built around a search term.** Go through the service pages and the FAQ and rewrite the vaguest answers as direct, complete sentences a chatbot could lift word for word — because that is exactly what it will do if it’s made easy.',
        },
        { kind: 'heading', text: '2. Make the Google Business Profile answer for you' },
        {
          kind: 'paragraph',
          text: 'Google’s AI pulls heavily from the Business Profile: the Q&A section, the services list, the attributes, and the text of the reviews themselves. A profile with the right category, real answers to the questions customers actually ask, and recent reviews that mention specifics — not just “great service!” — gives the AI something concrete to summarize. **An empty Q&A section is a gap the AI fills with a competitor’s answer, not a neutral blank space.**',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'A complete, accurate profile is the one signal an AI can navigate by with confidence.',
          src: aiLocalPickBeacon,
          alt: 'A business profile card glowing like a lighthouse beacon on a dark coastline, guiding a small AI-shaped figure through fog past dim, unlit competitor cards.',
        },
        { kind: 'heading', text: '3. Fix the facts that change the most first' },
        {
          kind: 'paragraph',
          text: 'Hours, service area, and phone number sound too basic to matter, but they’re exactly what an AI checks first to decide whether an answer is safe to give confidently. A profile that still lists last year’s hours or a service area that hasn’t been updated since a business expanded to a new suburb reads as unreliable, and **an AI that can’t verify the basics won’t risk naming that business at all, however good the actual service is.**',
        },
        { kind: 'heading', text: '4. Check what AI already says about the business' },
        {
          kind: 'paragraph',
          text: 'Before changing anything, ask ChatGPT and Google’s AI Overview the exact question customers ask — “best med spa in Dallas for laser treatments,” “roofer near Frisco open Saturdays.” Read what comes back. If the business isn’t named, or the description is wrong or years out of date, that is the real starting list, not a hypothetical one. **A business can’t fix a description it has never read.** If it’s unclear where the gaps actually are beyond that, the free four-minute [Growth Score](/growth-score) turns the guessing into an actual list of what to fix first.',
        },
        {
          kind: 'quote',
          text: 'For a growing share of local searches, there’s no results page to rank in — there’s just the AI’s one answer.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Ignore anyone selling “AI SEO” as a one-time trick — stuffing keywords into an FAQ won’t fool a system built specifically to detect that kind of padding. Ignore the temptation to rewrite the entire site this week; the actual fix is targeted — profile, reviews, specific answers — not a redesign. And ignore vanity metrics some tools promise to track, like a raw count of “AI mentions”: a mention that repeats the wrong phone number or an outdated address does more damage than no mention at all. **Accuracy beats volume every time an AI is the one repeating what it found**, and no dashboard fixes that for a business that hasn’t checked its own facts.',
        },
        {
          kind: 'paragraph',
          text: 'None of this replaces a site that already converts once a customer lands on it — that’s a separate problem with a separate fix. But if the AI answering for a business today is confident, current, and correct, **that’s one less way DFW customers quietly go to a competitor before they ever see a webpage.** Start with the [Diagnostic](/diagnostic) — seven days, a real person reviewing what’s actually there, and a prioritized list of what to fix first.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Los buscadores acaban de cambiar a quién le recomiendan a tu próximo cliente, y ese cambio sale caro si lo ignoras y tienes un negocio en Dallas-Fort Worth. En las últimas semanas, los asistentes de Inteligencia Artificial — los AI Overviews de Google, ChatGPT y herramientas similares — dejaron de mostrar diez negocios para una búsqueda local y empezaron a nombrar solo uno. Search Engine Journal le puso nombre a esto: "Local 5.0", el punto donde la IA lee las reseñas de un negocio, su Perfil de Negocio en Google y su sitio web, y **directamente le dice a la persona a cuál negocio llamar, en lugar de entregarle una página de enlaces para que compare por su cuenta**.',
        },
        {
          kind: 'paragraph',
          text: 'Esto no es una función del futuro. Ya está activa en las herramientas que usan los clientes de DFW hoy mismo cuando escriben "mejor [servicio] cerca de mí" en el celular. La IA no ordena diez opciones para que alguien las revise una por una — elige una y la presenta como un hecho resuelto. Que la Inteligencia Artificial mencione tu marca, y qué tan bien puede describir lo que realmente haces, se volvió tan importante como tu posición en Google. **En una parte cada vez más grande de las búsquedas locales ya no hay una lista de resultados para posicionarse — solo hay una respuesta.**',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'La IA ya comparó todas las opciones en privado — el cliente solo ve la que eligió.',
          src: aiLocalPickStorefront,
          alt: 'Un ícono de fachada iluminado que destaca entre una fila de fachadas grises idénticas, con un haz de luz desde una burbuja de chat que apunta hacia él.',
        },
        { kind: 'heading', text: 'Por qué importa para los negocios de servicio en DFW' },
        {
          kind: 'paragraph',
          text: 'Para un med spa, un techador o un restaurante que compite en todo el Metroplex, esto cambia la mecánica real de cómo te encuentran. Antes, un cliente veía tu negocio junto a nueve competidores y elegía por precio, cercanía o una foto que le llamó la atención. Ahora la IA hace esa comparación en privado, antes de que el cliente vea ninguna lista, y le entrega un solo nombre — seguro, definitivo, sin mencionar a un segundo lugar. Si la IA tiene información clara y consistente para tomar esa decisión, ese nombre es tu negocio. Si no la tiene — si el perfil está incompleto, las reseñas son genéricas o el sitio nunca responde la pregunta específica que hizo el cliente — la IA de todos modos va a responder con seguridad. Simplemente va a recomendar a quien mejor entendió, aunque ese competidor sea objetivamente peor. **Los negocios que más pierden aquí no son los que tienen menos presupuesto de marketing — son los que tienen su información real en internet incompleta, desactualizada o inconsistente, y eso no depende de cuánto gastan.** Esto es lo que debes revisar esta semana, en orden.',
        },
        { kind: 'heading', text: '1. Responde la pregunta específica, no la palabra clave' },
        {
          kind: 'paragraph',
          text: 'La mayoría de las páginas de servicio siguen escritas para palabras clave — "mejor techador en Plano" — en lugar de la pregunta real que un cliente le escribe a una IA, algo más parecido a "quién arregla daño de granizo en un techo de metal cerca de Plano sin seis semanas de espera". **La IA premia la especificidad que puede citar directamente, no una página armada alrededor de un término de búsqueda.** Revisa tus páginas de servicio y tu FAQ, y reescribe las respuestas más vagas como oraciones directas y completas que un chatbot pueda tomar tal cual — porque eso es exactamente lo que va a hacer si se lo pones fácil.',
        },
        { kind: 'heading', text: '2. Haz que tu Perfil de Negocio en Google responda por ti' },
        {
          kind: 'paragraph',
          text: 'La IA de Google se apoya mucho en el Perfil de Negocio: la sección de preguntas y respuestas, la lista de servicios, los atributos y el texto mismo de las reseñas. Un perfil con la categoría correcta, respuestas reales a lo que los clientes realmente preguntan, y reseñas recientes que mencionan detalles — no solo "¡excelente servicio!" — le da a la IA algo concreto para resumir. **Una sección de preguntas y respuestas vacía es un hueco que la IA llena con la respuesta de un competidor, no un espacio neutral.**',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'Un perfil completo y exacto es la única señal por la que una IA puede navegar con confianza.',
          src: aiLocalPickBeacon,
          alt: 'Una tarjeta de perfil de negocio que brilla como un faro en una costa oscura, guiando una pequeña figura con forma de IA entre la niebla, más allá de tarjetas de competidores apagadas.',
        },
        { kind: 'heading', text: '3. Arregla primero los datos que más cambian' },
        {
          kind: 'paragraph',
          text: 'Horario, zona de cobertura y teléfono suenan demasiado básicos como para importar, pero son justo lo primero que revisa una IA para decidir si puede dar una respuesta con confianza. Un perfil que todavía muestra el horario del año pasado, o una zona de cobertura que no se actualizó desde que el negocio creció a una nueva zona del área, se lee como poco confiable, y **una IA que no puede verificar lo básico prefiere no arriesgarse a nombrar ese negocio, sin importar qué tan bueno sea el servicio real.**',
        },
        { kind: 'heading', text: '4. Revisa qué dice la IA de tu negocio ahora mismo' },
        {
          kind: 'paragraph',
          text: 'Antes de cambiar nada, pregúntale a ChatGPT y al AI Overview de Google exactamente lo que preguntan tus clientes — "mejor med spa en Dallas para tratamientos láser", "techador cerca de Frisco que trabaje los sábados". Lee lo que responde. Si tu negocio no aparece, o la descripción está mal o lleva años sin actualizarse, esa es tu lista de pendientes real, no una hipotética. **No puedes arreglar una descripción que nunca leíste.** Si después de esto no queda claro dónde están los huecos, el [Growth Score](/growth-score) gratis de cuatro minutos convierte esa duda en una lista concreta de qué arreglar primero.',
        },
        {
          kind: 'quote',
          text: 'En una parte cada vez más grande de las búsquedas locales ya no hay una lista de resultados para posicionarse — solo hay una respuesta.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'Ignora a quien te venda "SEO para IA" como truco de una sola vez — rellenar un FAQ de palabras clave no engaña a un sistema diseñado justo para detectar ese relleno. Ignora la tentación de reescribir todo el sitio esta semana; el arreglo real es puntual — perfil, reseñas, respuestas específicas — no un rediseño completo. Y ignora las métricas de vanidad que algunas herramientas prometen medir, como un conteo crudo de "menciones de IA": una mención que repite el teléfono equivocado o una dirección vieja hace más daño que ninguna mención. **La exactitud gana siempre que es una IA la que repite lo que encontró**, y ningún panel de control arregla eso si el negocio nunca revisó sus propios datos.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto reemplaza un sitio que ya convierte una vez que el cliente llega — ese es otro problema con otro arreglo. Pero si la IA que responde por tu negocio hoy es segura, actual y correcta, **esa es una forma menos de que un cliente en DFW se vaya en silencio con la competencia antes de siquiera ver tu página.** Empieza con el [Diagnóstico](/diagnostic) — siete días, una persona real revisando lo que realmente existe, y una lista priorizada de qué arreglar primero.',
        },
      ],
    },
  },
  {
    slug: { en: 'missed-calls-lost-jobs-dfw', es: 'llamadas-perdidas-trabajos-dfw' },
    title: {
      en: "The missed call that's costing your DFW home improvement business the job",
      es: 'La llamada perdida que le está costando el contrato a tu negocio de remodelación en DFW',
    },
    excerpt: {
      en: 'Every ring that goes to voicemail is a lead about to call your competitor. Here’s the three-step fix DFW home improvement businesses can run this week — no agency required.',
      es: 'Cada timbre que se va al buzón de voz es un lead a punto de llamar a tu competencia. Este es el arreglo de tres pasos que un negocio de remodelación en DFW puede implementar esta semana — sin agencia.',
    },
    category: 'web-conversion',
    publishedAt: '2026-08-20',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-secondary/20 to-primary/20',
    coverVariant: 'insight',
    coverImage: missedCallsCover,
    coverAlt: {
      en: 'A rotary phone receiver dangling off the hook above an hourglass with sand draining fast.',
      es: 'Un auricular de teléfono antiguo colgando fuera de la base, sobre un reloj de arena que se vacía rápido.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Missed Calls Cost DFW Contractors Jobs | Astratta',
      es: 'Llamadas Perdidas le Cuestan Contratos en DFW | Astratta',
    },
    metaDescription: {
      en: "Missed calls are costing Dallas–Fort Worth contractors real jobs. Here's the three-step, no-agency fix: track the leak, answer fast, centralize every lead.",
      es: 'Las llamadas perdidas le cuestan contratos a los negocios de Dallas–Fort Worth. El arreglo de tres pasos sin agencia: rastrear, responder rápido y centralizar.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Every contractor in Dallas–Fort Worth says some version of the same thing: **the day I don’t pick up, that lead calls the next name on the list.** It’s not a complaint about volume — most home improvement businesses in DFW get enough calls. It’s a complaint about what happens in the fifteen minutes after a ring goes unanswered, when a homeowner with a leaking roof or a broken AC unit is already dialing the next number on Google.',
        },
        { kind: 'heading', text: 'What’s actually draining the pipeline' },
        {
          kind: 'paragraph',
          text: 'The instinct is to blame lead quality or the ad budget. The real cause is almost always response time. A prospect who’s already compared two or three companies treats the first business to respond as the most trustworthy one, regardless of price or reviews. **Speed to first contact functions like a tiebreaker for every job that isn’t already decided.** A missed call isn’t a missed opportunity in the abstract — it’s a specific homeowner, standing in their kitchen, about to dial the next number down the list.',
        },
        {
          kind: 'paragraph',
          text: 'Add up where those leads actually go once they escape a phone call, and the pattern repeats across nearly every DFW home services business we’ve looked at: a text left unanswered on a personal cellphone, a Facebook DM read at 9pm after the crew’s already gone home, a voicemail nobody transcribes until the next morning. None of these are dramatic failures. They’re just small gaps, repeated dozens of times a month, that a homeowner mid-emergency isn’t willing to wait through.',
        },
        {
          kind: 'paragraph',
          text: 'There’s also a version of this problem that isn’t about answering at all — it’s about where the answer goes afterward. A prospect gets a callback, gives their address and the type of job, and that information lives in a text thread on someone’s personal phone. Three weeks later, when it’s time to follow up on the estimate, nobody remembers to, because the information never left that one phone.',
        },
        { kind: 'heading', text: '1. Put a number on the leak' },
        {
          kind: 'paragraph',
          text: 'Before you fix anything, measure how much is actually leaking. A dedicated call tracking number — routed through your Google Ads, your Google Business Profile, or your website — tells you exactly how many calls come in, how many get answered live, and what time of day the rest disappear. Most owners guess at this number and guess wrong; the real answer is usually worse during job-site hours, between roughly 8am and 4pm, than anyone expects. **You can’t fix a leak you’ve never quantified.** Tools like CallRail or a dedicated WhatsApp Business line do this without buying a new phone system.',
        },
        { kind: 'heading', text: '2. Answer in under 60 seconds — even when you can’t' },
        {
          kind: 'paragraph',
          text: 'Set up an SMS or WhatsApp auto-response that fires the moment a call goes unanswered: a short message confirming you saw the call and asking what the problem is and where they’re located. **The first 60 seconds after a missed call decide whether that lead is still yours**, because it’s the window where a homeowner is still deciding whether to keep dialing down the list or wait for a callback. It doesn’t replace the callback — it holds the lead in place until someone on the crew can make it.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'You can’t fix a leak you’ve never measured — a tracking number turns guesses into a real percentage.',
          src: missedCallsLeakTracking,
          alt: 'A magnifying glass hovering over a dripping faucet shaped like a phone handset, with drops falling into a bucket marked with a rising number.',
        },
        { kind: 'heading', text: '3. Get every lead into one place' },
        {
          kind: 'paragraph',
          text: 'Migrate the contacts scattered across a personal cellphone, Instagram DMs, and text threads into one centralized CRM — even the free tier of HubSpot, or a shared spreadsheet with reminders, is enough to start. A lead that lives only on one person’s phone disappears the moment that person is busy on a job, out sick, or on vacation, and nobody else even knows it exists. **The system has to survive any single employee, including the owner.**',
        },
        { kind: 'heading', text: 'How you measure it' },
        {
          kind: 'paragraph',
          text: 'Track two numbers, not ten: the percentage of calls answered live, not sent to voicemail, and the cost per estimate booked — not cost per click, and not raw lead count. **A lead that never books a visit is worth nothing, no matter how cheap it was to generate on the ad side.** Both numbers show up directly in the CRM and the call-tracking dashboard once they’re set up; you don’t need a new report or a monthly export, just a five-minute look at the ones you already have, once a week.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'A lead scattered across three apps and one phone isn’t a system — it’s a bet that nothing goes wrong.',
          src: missedCallsUnifiedInbox,
          alt: 'Several paper airplanes, each labeled by a different channel, converging into a single funnel that feeds one open notebook.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t outsource this to a generic answering service that reads a script with no context on your business — that answers the ring, but it doesn’t solve the trust problem a missed call creates. Don’t let the auto-response replace a real callback within the hour; it’s a bridge to buy time, not the destination. And don’t measure “leads captured” on its own as a sign the system is working: **a captured lead that never turns into a booked appointment is a vanity metric**, and chasing that number alone can make a broken system look healthy on paper.',
        },
        {
          kind: 'quote',
          text: 'The business that answers first isn’t the best contractor in DFW — it’s just the one still in the room when the decision gets made.',
        },
        {
          kind: 'paragraph',
          text: 'None of this requires new hires or a phone system overhaul. A tracking number, an auto-response, and a shared CRM are usually a week of setup, not a quarter. If you run a [home improvement business](/industries/home-improvement) in DFW and aren’t sure whether this is actually where you’re leaking revenue, the free [Growth Score](/growth-score) will tell you in four minutes.',
        },
        {
          kind: 'paragraph',
          text: 'And if your issue isn’t missed calls but a website that gets traffic and never converts, [we’ve covered that gap separately](/blog/traffic-no-leads-dallas) — it’s a different fix, with a different set of steps. Start with the [Diagnostic](/diagnostic) if you want a real person to find exactly where yours is.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Todo contratista en Dallas–Fort Worth dice alguna versión de lo mismo: **el día que no contesto, ese lead llama al siguiente nombre de la lista.** No es un problema de volumen — la mayoría de los negocios de remodelación en DFW reciben suficientes llamadas. Es un problema de lo que pasa en los quince minutos después de que un timbre no se contesta, cuando un dueño de casa con una gotera en el techo o el aire acondicionado dañado ya está marcando el siguiente número en Google.',
        },
        { kind: 'heading', text: 'Qué está drenando realmente el embudo' },
        {
          kind: 'paragraph',
          text: 'El instinto es culpar a la calidad del lead o al presupuesto de anuncios. La causa real casi siempre es el tiempo de respuesta. Un prospecto que ya comparó dos o tres empresas trata al primer negocio que responde como el más confiable, sin importar precio ni reseñas. **La velocidad de respuesta funciona como el desempate para cualquier trabajo que todavía no está decidido.** Una llamada perdida no es una oportunidad perdida en abstracto — es un dueño de casa específico, parado en su cocina, a punto de marcar el siguiente número de la lista.',
        },
        {
          kind: 'paragraph',
          text: 'Suma a dónde van esos leads una vez que se escapan de una llamada, y el patrón se repite en casi todos los negocios de servicios para el hogar que hemos visto en DFW: un mensaje de texto sin responder en un celular personal, un DM de Facebook que se lee a las 9pm cuando la cuadrilla ya se fue a casa, un buzón de voz que nadie transcribe hasta la mañana siguiente. Ninguna de estas es una falla dramática. Son huecos pequeños, repetidos decenas de veces al mes, que un dueño de casa en medio de una emergencia no está dispuesto a esperar.',
        },
        {
          kind: 'paragraph',
          text: 'Hay también una versión de este problema que no tiene que ver con contestar, sino con a dónde va la respuesta después. Un prospecto recibe una llamada de vuelta, da su dirección y el tipo de trabajo, y esa información queda viviendo en un hilo de texto en el celular de alguien. Tres semanas después, cuando toca dar seguimiento a la cotización, nadie se acuerda, porque la información nunca salió de ese teléfono.',
        },
        { kind: 'heading', text: '1. Ponle un número a la fuga' },
        {
          kind: 'paragraph',
          text: 'Antes de arreglar algo, mide cuánto se está perdiendo de verdad. Un número de rastreo de llamadas dedicado — conectado a tus anuncios de Google, a tu Google Business Profile o a tu página web — te dice exactamente cuántas llamadas entran, cuántas se contestan en vivo y a qué hora del día se pierden las demás. La mayoría de los dueños adivinan este número y adivinan mal; la realidad suele ser peor durante el horario de obra, entre las 8am y las 4pm, de lo que cualquiera espera. **No puedes arreglar una fuga que nunca cuantificaste.** Herramientas como CallRail o una línea dedicada de WhatsApp Business hacen esto sin necesidad de comprar un sistema telefónico nuevo.',
        },
        { kind: 'heading', text: '2. Responde en menos de 60 segundos — incluso cuando no puedes contestar' },
        {
          kind: 'paragraph',
          text: 'Configura una respuesta automática de SMS o WhatsApp que se dispare en el momento en que una llamada se pierde: un mensaje corto confirmando que la viste y preguntando cuál es el problema y en qué zona está. **Los primeros 60 segundos después de una llamada perdida deciden si ese lead sigue siendo tuyo**, porque es la ventana en la que el dueño de casa todavía está decidiendo si sigue marcando la lista o espera tu llamada de vuelta. No reemplaza la llamada real — sostiene al lead en su lugar hasta que alguien de la cuadrilla pueda devolverla.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'No puedes arreglar una fuga que nunca mediste — un número de rastreo convierte las suposiciones en un porcentaje real.',
          src: missedCallsLeakTracking,
          alt: 'Una lupa sobre un grifo con forma de auricular telefónico goteando, con gotas cayendo en un balde marcado con un número que sube.',
        },
        { kind: 'heading', text: '3. Junta cada lead en un solo lugar' },
        {
          kind: 'paragraph',
          text: 'Migra los contactos que hoy viven dispersos — el celular personal, los DMs de Instagram, los hilos de texto — hacia un CRM centralizado, aunque sea la versión gratuita de HubSpot o un Google Sheet compartido con recordatorios; con eso basta para empezar. Un lead que solo vive en el teléfono de una persona desaparece en cuanto esa persona está ocupada en una obra, enferma o de vacaciones, y nadie más siquiera sabe que existió. **El sistema tiene que sobrevivir a cualquier empleado, incluyendo al dueño.**',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Rastrea dos números, no diez: el porcentaje de llamadas contestadas en vivo, no las que se van a buzón de voz, y el costo por estimate agendado — no el costo por clic, ni el conteo crudo de leads. **Un lead que nunca agenda una visita no vale nada, sin importar qué tan barato fue atraerlo del lado de los anuncios.** Ambos números se ven directamente en el CRM y en el panel del número de rastreo una vez configurados; no necesitas un reporte nuevo ni una exportación mensual, solo cinco minutos revisando lo que ya tienes, una vez por semana.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Un lead disperso en tres apps y un teléfono no es un sistema — es una apuesta a que nada salga mal.',
          src: missedCallsUnifiedInbox,
          alt: 'Varios aviones de papel, cada uno de un canal distinto, convergiendo en un embudo que alimenta un solo cuaderno abierto.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No tercerices esto a un servicio de contestadora genérico que lee un guion sin contexto de tu negocio — eso responde el timbre, pero no resuelve el problema de confianza que crea una llamada perdida. No dejes que la respuesta automática reemplace la llamada real de vuelta dentro de la hora; es un puente para ganar tiempo, no el destino. Y no midas “leads capturados” por sí solo como señal de que el sistema funciona: **un lead capturado que nunca se convierte en cita agendada es una métrica de vanidad**, y perseguir solo ese número puede hacer que un sistema roto se vea saludable en el papel.',
        },
        {
          kind: 'quote',
          text: 'El negocio que responde primero no es el mejor contratista de DFW — es simplemente el que sigue en el cuarto cuando se toma la decisión.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto requiere contratar gente nueva ni cambiar de sistema telefónico. Un número de rastreo, una respuesta automática y un CRM compartido suelen tomar una semana de configuración, no un trimestre. Si tienes un [negocio de remodelación](/industries/home-improvement) en DFW y no sabes si esta es realmente tu fuga de ingresos, el [Growth Score](/growth-score) gratis te lo dice en cuatro minutos.',
        },
        {
          kind: 'paragraph',
          text: 'Y si tu problema no son las llamadas perdidas sino un sitio web que recibe tráfico y nunca convierte, [ya escribimos sobre esa fuga por separado](/blog/traffic-no-leads-dallas) — es un arreglo distinto, con pasos distintos. Empieza con el [Diagnóstico](/diagnostic) si quieres que una persona real encuentre exactamente dónde está la tuya.',
        },
      ],
    },
  },
  {
    slug: { en: 'google-ads-target-overperformance-dallas', es: 'fin-sobrerendimiento-google-ads-dallas' },
    title: {
      en: 'Google Ads just removed a hidden discount from your Dallas campaigns',
      es: 'Google le quitó el descuento oculto a tus campañas de anuncios en Dallas',
    },
    excerpt: {
      en: 'Since August 17, Google Ads no longer lets Target CPA and Target ROAS campaigns spend less than the number you set — even when they’d been doing exactly that for months. Here’s what to check in your Dallas account this week.',
      es: 'Desde el 17 de agosto, Google Ads ya no deja que las campañas con CPA o ROAS objetivo gasten menos del número que configuraste — aunque llevaran meses haciendo justo eso. Esto es lo que debes revisar en tu cuenta de Dallas esta semana.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-08-25',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: googleAdsCover,
    coverAlt: {
      en: 'A glass tank of water sitting calm below a marked target line, with a valve on the outside just beginning to close as the water level starts rising toward the line.',
      es: 'Un tanque de vidrio con agua tranquila debajo de una línea marcada como objetivo, con una válvula en el costado empezando a cerrarse mientras el nivel del agua sube hacia la línea.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Google Ads Change Hits Dallas Ad Accounts | Astratta',
      es: 'Google Ads Cambió y Afecta a Dallas | Astratta',
    },
    metaDescription: {
      en: "Google changed how Target CPA and ROAS campaigns spend on August 17. Here's what Dallas advertisers should check this week before cost per lead rises.",
      es: 'Google cambió cómo gastan las campañas con CPA y ROAS objetivo el 17 de agosto. Esto es lo que debe revisar tu cuenta de anuncios en Dallas esta semana.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'On August 17, 2026, Google quietly turned off a setting most advertisers didn’t know they had. If your Google Ads account runs Target CPA or Target ROAS bidding — the two most common ways agencies and in-house marketers manage paid search budgets for businesses across Dallas–Fort Worth — Smart Bidding is no longer allowed to spend less than the target you set, even when it easily could.',
        },
        {
          kind: 'paragraph',
          text: 'Before the change, a budget-limited campaign that was quietly beating its target — landing a $5 cost per lead against a $10 target, for example — kept that gap as a kind of free efficiency Google called “target overperformance.” **After August 17, Smart Bidding stops banking that gap and pushes spend toward the number actually sitting in your campaign settings, whether or not anyone has looked at that number in months.**',
        },
        { kind: 'heading', text: 'Why this matters for Dallas–Fort Worth ad accounts' },
        {
          kind: 'paragraph',
          text: 'Almost every med spa, roofer, and law firm running Google Ads in DFW has a CPA or ROAS target that was set once — usually when the campaign launched — and never revisited, because performance looked fine and nobody had a reason to go looking. **That’s exactly the kind of account this change targets: the one that’s been quietly running better than the number written down, for reasons nobody’s checked lately.**',
        },
        {
          kind: 'paragraph',
          text: 'Search ads in DFW are already expensive because so many home services, med spa, and legal accounts compete for the same handful of high-intent keywords. A campaign that’s been landing leads under target for months usually means an agency stopped tightening the account once it “worked,” not that the account was actually optimized. When the algorithm stops covering for that inattention, the account’s real, current cost structure shows up on the bill instead of staying hidden on a dashboard nobody checked.',
        },
        {
          kind: 'paragraph',
          text: 'This isn’t a problem still on the horizon — it already happened over a week ago. If nobody on your team has opened Google Ads since mid-August, whatever drift is occurring has been running for days, not hours. It hits hardest on the accounts spending $1,000 to $3,000 a month with a target an agency configured once and hasn’t actively watched since.',
        },
        { kind: 'heading', text: '1. Find out if you’re even affected' },
        {
          kind: 'paragraph',
          text: 'Open Google Ads, go into each campaign running Target CPA or Target ROAS, and look for the “Limited by budget” status. Only campaigns carrying that label were part of the change — an account with budget headroom to spare, or one running Maximize Conversions with no target at all, isn’t touched by this. The label sits right in the campaign table; add the “Bid strategy status” column if it isn’t showing by default, and sort by it so every budget-limited campaign lands at the top of the list. **Five minutes in the campaign list tells you whether this is your problem or someone else’s.**',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'The “Limited by budget” label separates the accounts this change touches from the ones it doesn’t.',
          src: googleAdsBudgetAudit,
          alt: 'A magnifying glass hovering over a row of gauges on a control panel; one gauge is dusty with a needle that hasn’t moved in a long time, sharply visible under the glass while the others blur.',
        },
        { kind: 'heading', text: '2. Compare the target to what you were actually paying' },
        {
          kind: 'paragraph',
          text: 'Google published a Bid Target Adjustment Tool on July 6 specifically so advertisers could see this gap before the deadline, and it’s still useful after the fact. Pull the actual cost per lead or actual ROAS from the last 30 days and set it next to the target sitting in the campaign. **A target that was set to protect margin months ago isn’t the same number as what a lead actually costs you today.**',
        },
        { kind: 'heading', text: '3. Reset the target on purpose' },
        {
          kind: 'paragraph',
          text: 'If there’s a real gap, don’t just nudge the number down to match recent performance and move on. Decide what a lead is actually worth to your business right now — including the ones that don’t close — and set the target to that figure. For a business booking $600 average jobs at a 25% close rate, a lead is worth roughly $150 before ad spend; the target should sit close to that number, not to whatever an old dashboard happened to be hitting. **A Target CPA is a business decision about margin, not a technical setting an agency configures once and forgets.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Resetting on purpose means picking the number margin actually supports — not whatever the dashboard happened to show.',
          src: googleAdsDeliberateReset,
          alt: 'A hand turning a large dial by hand, moving the needle away from a worn red zone toward a small hand-placed marker further around the dial, with a wrench resting nearby.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Ignore any advice that says the fix is abandoning Smart Bidding for manual CPC — manual bidding solves a different problem and usually performs worse at the volumes most DFW accounts run. Ignore panic headlines calling this the end of automated bidding, too; Smart Bidding still does the heavy lifting of finding the right auctions, this change only affects how tightly it’s allowed to hold the number you handed it. And ignore the version of this story that turns into “let Google’s AI handle everything,” because that’s the opposite lesson. **The algorithm was never what kept your costs down — a target you set and actually revisit was.** Removing the human check because the AI seems capable is exactly how an account drifts for six months before anyone notices.',
        },
        {
          kind: 'quote',
          text: 'A Target CPA nobody has looked at since it was set isn’t a strategy — it’s a number waiting to get expensive.',
        },
        {
          kind: 'paragraph',
          text: 'None of this requires switching agencies or rebuilding campaigns. It’s a 20-minute audit: check which campaigns are budget-limited, compare target to actual, reset on purpose. If paid ads are one piece of a marketing system nobody’s actively watching week to week, that’s the gap our [ongoing marketing systems](/systems) are built to catch before it costs real budget.',
        },
        {
          kind: 'paragraph',
          text: 'If you’re not sure whether your account was even affected, or nobody’s checking Google Ads changes like this one on a regular basis, the [Diagnostic](/diagnostic) is a week-long, human review of exactly where your marketing is leaking money — drift like this is precisely what it’s built to catch. And if your leak isn’t paid ads but [missed calls turning into missed jobs](/blog/missed-calls-lost-jobs-dfw), that’s a different fix worth reading separately.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'El 17 de agosto de 2026, Google apagó sin hacer ruido una función que la mayoría de los anunciantes ni sabía que tenía. Si tu cuenta de Google Ads corre pujas con CPA objetivo o ROAS objetivo — las dos formas más comunes en que agencias y equipos internos manejan presupuestos de búsqueda pagada en Dallas–Fort Worth — Smart Bidding ya no puede gastar menos del objetivo que configuraste, aunque pudiera hacerlo sin problema.',
        },
        {
          kind: 'paragraph',
          text: 'Antes del cambio, una campaña limitada por presupuesto que rendía mejor que su objetivo — un costo por lead de $5 contra un objetivo de $10, por ejemplo — se quedaba con esa diferencia como una especie de eficiencia gratis que Google llamaba “sobre-rendimiento de objetivo”. **Desde el 17 de agosto, Smart Bidding deja de guardar esa diferencia y empuja el gasto hacia el número que está escrito en la configuración de tu campaña, lo haya revisado alguien en los últimos meses o no.**',
        },
        { kind: 'heading', text: 'Por qué importa para las cuentas de anuncios en Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'Casi todo med spa, techero y despacho legal que corre Google Ads en DFW tiene un objetivo de CPA o ROAS que se configuró una sola vez — normalmente cuando lanzó la campaña — y nunca se volvió a tocar, porque el rendimiento se veía bien y nadie tenía motivo para revisarlo. **Esa es exactamente la cuenta que este cambio afecta: la que llevaba meses rindiendo mejor que el número anotado, por razones que nadie había revisado.**',
        },
        {
          kind: 'paragraph',
          text: 'Los anuncios de búsqueda en DFW ya son caros porque muchísimas cuentas de servicios para el hogar, med spas y despachos legales compiten por el mismo puñado de palabras clave de alta intención. Una campaña que lleva meses trayendo leads por debajo del objetivo casi siempre significa que la agencia dejó de ajustar la cuenta en cuanto “funcionó”, no que la cuenta estuviera realmente optimizada. Cuando el algoritmo deja de cubrir esa falta de atención, el costo real de la cuenta aparece en la factura en vez de quedarse escondido en un panel que nadie revisaba.',
        },
        {
          kind: 'paragraph',
          text: 'Esto no es un problema que viene — ya pasó hace más de una semana. Si nadie de tu equipo ha abierto Google Ads desde mediados de agosto, lo que sea que esté desviándose lleva días corriendo, no horas. Golpea más fuerte a las cuentas que gastan entre $1,000 y $3,000 al mes con un objetivo que una agencia configuró una vez y no ha vuelto a mirar.',
        },
        { kind: 'heading', text: '1. Averigua si de verdad te afecta' },
        {
          kind: 'paragraph',
          text: 'Entra a Google Ads, revisa cada campaña con CPA objetivo o ROAS objetivo, y busca la etiqueta “Limitada por presupuesto”. Solo las campañas con esa etiqueta forman parte del cambio — una cuenta con margen de presupuesto de sobra, o una que corre Maximizar Conversiones sin objetivo, no se ve tocada por esto. La etiqueta está en la misma tabla de campañas; agrega la columna “Estado de la estrategia de puja” si no aparece por defecto, y ordénala para que cada campaña limitada por presupuesto quede arriba de la lista. **Cinco minutos en la lista de campañas te dicen si este es tu problema o el de alguien más.**',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'La etiqueta “Limitada por presupuesto” separa las cuentas que este cambio toca de las que no.',
          src: googleAdsBudgetAudit,
          alt: 'Una lupa sobre una fila de medidores en un panel de control; uno está cubierto de polvo con una aguja que no se ha movido en mucho tiempo, nítido bajo la lupa mientras los demás se ven borrosos.',
        },
        { kind: 'heading', text: '2. Compara el objetivo con lo que de verdad estabas pagando' },
        {
          kind: 'paragraph',
          text: 'Google publicó una herramienta de ajuste de objetivos de puja el 6 de julio, justo para que los anunciantes vieran esta brecha antes del cambio, y sigue siendo útil ahora que ya pasó. Saca el costo por lead real o el ROAS real de los últimos 30 días y ponlo junto al objetivo que está en la campaña. **Un objetivo que se configuró para proteger el margen hace meses no es el mismo número que lo que un lead te cuesta hoy.**',
        },
        { kind: 'heading', text: '3. Reconfigura el objetivo a propósito' },
        {
          kind: 'paragraph',
          text: 'Si la brecha es real, no bajes el número nada más para que empate con el rendimiento reciente y sigas adelante. Decide cuánto vale de verdad un lead para tu negocio hoy — incluyendo los que no cierran — y pon el objetivo en esa cifra. Para un negocio que agenda trabajos de $600 en promedio con una tasa de cierre del 25%, un lead vale cerca de $150 antes del gasto en anuncios; el objetivo debe estar cerca de ese número, no de lo que un panel viejo estaba marcando. **Un CPA objetivo es una decisión de negocio sobre margen, no una configuración técnica que una agencia deja puesta y olvida.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Reconfigurar a propósito significa elegir el número que el margen realmente soporta — no lo que el panel estaba marcando.',
          src: googleAdsDeliberateReset,
          alt: 'Una mano girando un dial grande, moviendo la aguja lejos de una zona roja desgastada hacia una pequeña marca colocada a mano más adelante en el dial, con una llave de tuercas cerca.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'Ignora cualquier consejo que diga que la solución es abandonar Smart Bidding por puja manual — la puja manual resuelve un problema distinto y casi siempre rinde peor en los volúmenes que maneja la mayoría de las cuentas en DFW. Ignora también los titulares alarmistas que llaman a esto el fin de la puja automatizada; Smart Bidding sigue haciendo el trabajo pesado de encontrar las subastas correctas, este cambio solo afecta qué tan estrictamente puede sostener el número que le diste. Y evita la versión de esta historia que termina en “deja que la Inteligencia Artificial de Google se encargue de todo”, porque es la lección contraria. **El algoritmo nunca fue lo que mantenía tus costos bajos — era un objetivo que configuraste y de verdad revisabas.** Quitar la revisión humana porque la Inteligencia Artificial se ve capaz es exactamente cómo una cuenta se desvía durante seis meses sin que nadie se dé cuenta.',
        },
        {
          kind: 'quote',
          text: 'Un CPA objetivo que nadie ha vuelto a mirar desde que se configuró no es una estrategia — es un número esperando volverse caro.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto requiere cambiar de agencia ni reconstruir campañas. Es una auditoría de 20 minutos: revisar qué campañas están limitadas por presupuesto, comparar el objetivo contra lo real, reconfigurar a propósito. Si los anuncios pagados son una sola pieza de un sistema de marketing que nadie está vigilando semana a semana, esa es exactamente la brecha que nuestros [sistemas de marketing continuo](/systems) están hechos para atrapar antes de que cueste presupuesto real.',
        },
        {
          kind: 'paragraph',
          text: 'Si no sabes si tu cuenta se vio afectada, o nadie revisa cambios de Google Ads como este de forma regular, el [Diagnóstico](/diagnostic) es una revisión humana de siete días que encuentra exactamente dónde se está fugando tu marketing — un desvío como este es justo lo que está hecho para detectar. Y si tu fuga no son los anuncios pagados sino [las llamadas perdidas que se convierten en trabajos perdidos](/blog/missed-calls-lost-jobs-dfw), ese es un arreglo distinto que vale la pena leer aparte.',
        },
      ],
    },
  },
  {
    slug: { en: 'med-spa-no-show-leads-dallas', es: 'leads-que-no-se-presentan-med-spa-dallas' },
    title: {
      en: 'Your Dallas med spa books leads that never show up — here’s why',
      es: 'Tu med spa en Dallas agenda leads que nunca se presentan — esto es lo que pasa',
    },
    excerpt: {
      en: 'Most med spa leads we’ve reviewed in DFW don’t fail because the ad was wrong — they fail because nobody replied fast enough. Here’s the four-step fix and the one metric that actually tracks it.',
      es: 'La mayoría de los leads de med spa que hemos revisado en DFW no fallan por el anuncio — fallan porque nadie respondió a tiempo. Este es el arreglo de cuatro pasos y la única métrica que de verdad lo mide.',
    },
    category: 'web-conversion',
    publishedAt: '2026-08-27',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'clarity',
    coverImage: medSpaNoShowCover,
    coverAlt: {
      en: 'An appointment calendar with several confirmed time slots standing empty beside a phone showing an unanswered notification.',
      es: 'Un calendario de citas con varios horarios confirmados vacíos, junto a un teléfono con una notificación sin responder.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Med Spa Leads That No-Show in Dallas | Astratta',
      es: 'Leads de Med Spa que No se Presentan en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Dallas med spas lose consultations to no-shows, not bad leads. The exact fix — reply speed, shorter forms, reminder texts — and how to measure it working.',
      es: 'Los med spas en Dallas pierden consultas por no-shows, no por leads malos. El arreglo: respuesta rápida, formularios cortos y recordatorios, y cómo medirlo.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'We hear this from med spa owners across Dallas–Fort Worth almost word for word: "I get leads, they fill out the form, and half of them never show up to the consultation." The ad spend worked. The form got submitted. Then the appointment slot sits empty at the scheduled time, with no cancellation call and no explanation. That gap between a filled-out form and a person actually sitting in the chair is where a meaningful share of the marketing budget quietly disappears, and it’s rarely the ad campaign’s fault.',
        },
        { kind: 'heading', text: 'It isn’t a lead quality problem' },
        {
          kind: 'paragraph',
          text: 'The instinct is to blame the ad platform or the lead source — maybe the offer wasn’t strong enough, maybe Meta is sending in people who were never going to book. In the med spas we’ve reviewed across the Metroplex, the actual cause is almost always response time. A prospect who fills out a form at 8pm on a Tuesday and gets a reply the next morning has usually already found someone else by breakfast. **The lead didn’t disappear — a faster competitor answered first.** The second, quieter cause is what gets measured. Most practices track how many forms come in each week, not how many of those people actually sit down for the consultation, so the real leak never shows up on a dashboard anyone looks at until the appointment book tells the truth.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'The lead didn’t go cold — the reply just came too late.',
          src: medSpaNoShowSpeedToLead,
          alt: 'A stopwatch racing beside a phone lighting up with a reply notification, illustrating a business responding to a lead within seconds instead of hours.',
        },
        { kind: 'heading', text: '1. Reply inside 60 seconds, every time' },
        {
          kind: 'paragraph',
          text: 'The single highest-leverage fix is speed to first contact. A text or WhatsApp message that goes out within a minute of a form submission — even a short one confirming the request was received and asking for a good callback time — keeps a lead warm long enough for a real conversation to happen later that day. Most booking and CRM tools already support an instant auto-reply; the fix is turning it on and writing three sentences that read like a person, not shopping for new software.',
        },
        { kind: 'heading', text: '2. Cut the form down to three fields' },
        {
          kind: 'paragraph',
          text: 'A long intake form filters out exactly the people who are still deciding, and those undecided leads are the ones worth the most follow-up. Name, phone number, and the treatment they’re asking about is enough to start a conversation. Everything else — medical history, budget range, preferred date — belongs in the confirmation call or the intake paperwork after booking, not before it. **Every extra field on that first form is one more chance for someone to close the tab instead of finishing it.**',
        },
        { kind: 'heading', text: '3. Build a reminder sequence, not one confirmation text' },
        {
          kind: 'paragraph',
          text: 'A single confirmation text sent at the moment of booking is easy to forget by the time the appointment actually arrives, especially for a consultation booked a week or two out. A short sequence — a confirmation right after booking, a reminder 48 hours out, and a same-morning text — catches the person before life gets in the way. Most scheduling platforms, plus a basic SMS tool, can automate this in an afternoon. It doesn’t need a developer or a new system, just someone willing to set it up once.',
        },
        { kind: 'heading', text: '4. Show the booking page real proof, not just a calendar' },
        {
          kind: 'paragraph',
          text: 'A bare calendar widget asks someone to commit before they’ve seen a reason to. A real before/after photo, a two-line client quote, or a short note about what actually happens in the first visit — placed right next to the booking button — gives a hesitant lead the reassurance that gets a form actually finished instead of abandoned halfway through.',
        },
        {
          kind: 'quote',
          text: 'The lead didn’t disappear — a faster competitor answered first.',
        },
        { kind: 'heading', text: 'How to measure whether it’s working' },
        {
          kind: 'paragraph',
          text: 'The metric that matters here is show-up rate — consultations actually attended divided by consultations booked — not the number of forms submitted. Track it alongside cost per booked consultation. Both figures live in whatever booking or CRM software the practice already uses; most scheduling platforms report this once the funnel stages — booked, confirmed, attended, no-show — are actually set up to track it, which many aren’t by default. **A campaign that lowers cost per lead but never moves show-up rate hasn’t fixed anything — it’s just made the same problem cheaper to create.** Pull the number monthly and watch it move as each fix goes live, one at a time, so it’s clear which change actually helped.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'A reminder sequence beats a single confirmation text — it’s built to survive a busy week.',
          src: medSpaNoShowReminderSequence,
          alt: 'A checklist showing three completed steps — confirmation, 48-hour reminder, and same-day text — leading to a filled appointment slot.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t judge a campaign by form count alone — a form that’s easy to abandon looks identical to a form that converts until someone actually checks the show-up rate behind it. Don’t send one generic reminder and call the sequence finished; a single text a week before an appointment gets lost in everything else competing for attention that week. And don’t assume the ad account is broken before the response-time and reminder pieces are actually fixed first — most of the med spas we’ve looked at in DFW never needed a new campaign, just a faster reply and a follow-up sequence that didn’t stop after one message.',
        },
        {
          kind: 'paragraph',
          text: 'None of this requires hiring anyone. A booking tool that already supports auto-replies, a phone, and an afternoon spent writing four short messages covers most of it. If it’s unclear exactly where the leak is happening in a specific funnel, the [Diagnostic](/diagnostic) is seven days with a real person mapping that, lead by lead, instead of guessing. For a faster first read, the free four-minute [Growth Score](/growth-score) — or the [med spa page](/industries/med-spa) for what tends to show up most in this industry — is a reasonable place to start.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Escuchamos esto de dueños de med spas en todo Dallas–Fort Worth casi con las mismas palabras: "consigo leads, llenan el formulario, y la mitad nunca se presenta a la consulta." La inversión en anuncios funcionó. El formulario se envió. Y luego el horario de la cita se queda vacío, sin llamada de cancelación ni explicación. Esa brecha entre un formulario lleno y una persona sentada en la silla es donde desaparece en silencio buena parte del presupuesto de marketing — y casi nunca es culpa de la campaña.',
        },
        { kind: 'heading', text: 'No es un problema de calidad de los leads' },
        {
          kind: 'paragraph',
          text: 'El instinto es culpar a la plataforma de anuncios o a la fuente del lead — quizás la oferta no fue suficientemente atractiva, quizás Meta está mandando gente que nunca iba a agendar. En los med spas que hemos revisado en el Metroplex, la causa real casi siempre es el tiempo de respuesta. Un prospecto que llena un formulario un martes a las 8pm y recibe respuesta al día siguiente por la mañana ya encontró a alguien más antes del desayuno. **El lead no desapareció — un competidor más rápido respondió primero.** La segunda causa, más silenciosa, es qué se mide. La mayoría de las clínicas rastrea cuántos formularios llegan cada semana, no cuántas de esas personas realmente se sientan en la consulta, así que la fuga real nunca aparece en ningún panel — hasta que la agenda dice la verdad.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'El lead no se enfrió — la respuesta simplemente llegó tarde.',
          src: medSpaNoShowSpeedToLead,
          alt: 'Un cronómetro corriendo junto a un teléfono que se ilumina con una notificación de respuesta, mostrando a un negocio respondiendo a un lead en segundos y no en horas.',
        },
        { kind: 'heading', text: '1. Responde en menos de 60 segundos, siempre' },
        {
          kind: 'paragraph',
          text: 'El arreglo con más impacto es la velocidad de la primera respuesta. Un mensaje de texto o WhatsApp que sale en el primer minuto después de enviado el formulario — aunque sea corto, confirmando que la solicitud llegó y preguntando el mejor horario para llamar — mantiene al lead interesado el tiempo suficiente para que ocurra una conversación real más tarde ese mismo día. La mayoría de las herramientas de agenda y CRM ya soportan una respuesta automática instantánea; el arreglo es activarla y escribir tres frases que suenen a una persona, no comprar software nuevo.',
        },
        { kind: 'heading', text: '2. Reduce el formulario a tres campos' },
        {
          kind: 'paragraph',
          text: 'Un formulario largo filtra justo a las personas que todavía están decidiendo, y esos leads indecisos son los que más valen el seguimiento. Nombre, teléfono y el tratamiento que están buscando es suficiente para empezar una conversación. Todo lo demás — historial médico, presupuesto, fecha preferida — pertenece a la llamada de confirmación o al papeleo después de agendar, no antes. **Cada campo extra en ese primer formulario es una oportunidad más para que alguien cierre la pestaña en lugar de terminarlo.**',
        },
        { kind: 'heading', text: '3. Arma una secuencia de recordatorios, no un solo texto de confirmación' },
        {
          kind: 'paragraph',
          text: 'Un solo mensaje de confirmación enviado al momento de agendar es fácil de olvidar para cuando llega la fecha de la cita, sobre todo si la consulta se agendó con una o dos semanas de anticipación. Una secuencia corta — confirmación justo al agendar, recordatorio 48 horas antes, y un texto la misma mañana — atrapa a la persona antes de que la vida se interponga. La mayoría de las plataformas de agenda, más una herramienta básica de SMS, pueden automatizar esto en una tarde. No hace falta un desarrollador ni un sistema nuevo, solo alguien dispuesto a configurarlo una vez.',
        },
        { kind: 'heading', text: '4. Muestra prueba real en la página de agenda, no solo un calendario' },
        {
          kind: 'paragraph',
          text: 'Un calendario vacío le pide a alguien que se comprometa antes de haber visto una razón para hacerlo. Una foto real de antes/después, una cita de dos líneas de una clienta real, o una nota corta sobre qué pasa en la primera visita — puesta justo al lado del botón de agendar — le da a un lead dudoso la tranquilidad que hace que termine el formulario en lugar de abandonarlo a la mitad.',
        },
        {
          kind: 'quote',
          text: 'El lead no desapareció — un competidor más rápido respondió primero.',
        },
        { kind: 'heading', text: 'Cómo se mide si está funcionando' },
        {
          kind: 'paragraph',
          text: 'La métrica que importa aquí es la tasa de asistencia — consultas realmente atendidas dividido entre consultas agendadas — no el número de formularios enviados. Rastréala junto con el costo por consulta agendada. Ambas cifras viven en el software de agenda o CRM que la clínica ya usa; la mayoría de las plataformas reportan esto una vez que las etapas del embudo — agendada, confirmada, atendida, no-show — están realmente configuradas para rastrearlo, y muchas no lo están por defecto. **Una campaña que baja el costo por lead pero nunca mueve la tasa de asistencia no arregló nada — solo hizo el mismo problema más barato de crear.** Revisa el número cada mes y observa cómo se mueve con cada arreglo, uno a la vez, para que quede claro cuál cambio realmente ayudó.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Una secuencia de recordatorios le gana a un solo texto de confirmación — está hecha para sobrevivir una semana ocupada.',
          src: medSpaNoShowReminderSequence,
          alt: 'Una lista de verificación con tres pasos completados — confirmación, recordatorio a las 48 horas y texto el mismo día — que lleva a una cita cumplida.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No juzgues una campaña solo por el número de formularios — un formulario fácil de abandonar se ve idéntico a uno que convierte, hasta que alguien revisa la tasa de asistencia detrás de él. No mandes un solo recordatorio genérico y des la secuencia por terminada; un solo texto una semana antes de la cita se pierde entre todo lo demás que compite por la atención esa semana. Y no asumas que la cuenta de anuncios está rota antes de arreglar primero el tiempo de respuesta y los recordatorios — la mayoría de los med spas que hemos revisado en DFW nunca necesitaron una campaña nueva, solo una respuesta más rápida y una secuencia de seguimiento que no se detuviera después de un solo mensaje.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto requiere contratar a nadie. Una herramienta de agenda que ya soporte respuestas automáticas, un teléfono y una tarde para escribir cuatro mensajes cortos cubre casi todo. Si no queda claro exactamente dónde está la fuga en un embudo específico, el [Diagnóstico](/diagnostic) son siete días con una persona real mapeando eso, lead por lead, en lugar de adivinar. Para una primera revisión más rápida, el [Growth Score](/growth-score) gratis de cuatro minutos — o la [página de med spa](/industries/med-spa) para lo que más se repite en este rubro — es un buen punto de partida.',
        },
      ],
    },
  },
  {
    slug: { en: 'social-search-demand-dallas', es: 'redes-sociales-demanda-busqueda-dallas' },
    title: {
      en: 'Google Can Now Show If Your Social Posts Bring Dallas Customers',
      es: 'Google ya te dice si tus redes sociales le traen clientes a tu negocio en Dallas',
    },
    excerpt: {
      en: "Search Console just started connecting specific Instagram and TikTok posts to the Google searches they generate. Here's how a Dallas–Fort Worth business checks whether social content is actually working before posting anything else.",
      es: 'Search Console empezó a conectar publicaciones específicas de Instagram y TikTok con las búsquedas de Google que generan. Así puede un negocio de Dallas–Fort Worth comprobar si sus redes sociales de verdad están funcionando.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-09-01',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: socialSearchDemandCover,
    coverAlt: {
      en: 'Two ribbon-shaped light trails — one made of small social-post tiles, one shaped like a search bar — curving toward each other and merging into a single bright thread.',
      es: 'Dos franjas de luz — una formada por pequeñas publicaciones en cuadrícula, otra con forma de barra de búsqueda — que se curvan una hacia la otra y se funden en un solo trazo brillante.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Social Posts vs. Search Demand in Dallas | Astratta',
      es: 'Redes Sociales y Búsquedas en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Google Search Console now shows whether Instagram and TikTok posts drive Google searches for your Dallas–Fort Worth business. What to check this week.',
      es: 'Search Console ya muestra si tus publicaciones de Instagram y TikTok generan búsquedas en Google para tu negocio en Dallas–Fort Worth. Qué revisar esta semana.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: "On July 29, 2026, Google quietly rolled out something Dallas–Fort Worth business owners have wanted for years: a way to prove that a social media post actually drove someone to search for your business. The feature is called platform properties, and it lives inside Google Search Console — the free tool most businesses already have installed but rarely open. Link an Instagram, TikTok, YouTube, or X account to a platform property, and Search Console starts reporting the impressions and clicks specific videos generate inside Google Search, Discover, and Google News, not just inside the social app itself.",
        },
        {
          kind: 'paragraph',
          text: "Search Engine Land confirmed on August 18 what the feature had only hinted at three weeks earlier: this isn't a vanity-metrics dashboard bolted onto Search Console. **It's the first tool that connects a specific piece of social content to a specific search someone typed into Google afterward**, closing a gap that's forced marketers to guess for a decade whether social content and search traffic had anything to do with each other.",
        },
        { kind: 'heading', text: 'Why this matters for Dallas–Fort Worth businesses' },
        {
          kind: 'paragraph',
          text: 'Every restaurant, med spa, and home improvement business in DFW that’s been told to "be more active on social media" has run the same experiment blind: post consistently, rack up views and likes, and hope some of that attention eventually shows up as customers walking in the door. There’s never been a way to check whether it actually did — engagement metrics live inside each platform’s own dashboard, sealed off from anything Google reports about your business.',
        },
        {
          kind: 'paragraph',
          text: 'That blind spot has been expensive in a market this crowded. DFW has more restaurants, med spas, and home improvement contractors competing for the same short-form video attention than almost any metro in the country, which means a lot of businesses have been paying someone — an employee, a freelancer, an agency — to produce content with no real answer to the one question that decides whether it’s worth continuing: did this actually bring in a customer, or did it just perform well inside an app that has no idea what a customer is worth to you?',
        },
        {
          kind: 'paragraph',
          text: "We saw this firsthand with Perreando Hotdog, a DFW restaurant client whose short-form video campaign put up 292,000 organic views in 90 days without a dollar of ad spend. That's a real result by any measure — but at the time, there was no way to show how many of those views turned into someone typing the restaurant's name into Google that same week. **Platform properties expose that link for the first time, for any business willing to spend ten minutes setting it up.**",
        },
        { kind: 'heading', text: 'What to do this week' },
        { kind: 'heading', text: '1. Connect your platform properties' },
        {
          kind: 'paragraph',
          text: "In Search Console, go to property settings and add a platform property for each social account your business actively posts from — Instagram, TikTok, YouTube, and X are all supported. Each platform requires its own verification step, usually a code added to your bio or a linked website, so budget fifteen minutes per account, not per business. A med spa running Instagram and TikTok, or a home improvement contractor running TikTok and YouTube, should expect two separate setups, not one. **Do this before you judge whether social content is worth the time it takes to produce — you can't measure what you never connected.**",
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: "The account only starts reporting once it's actually connected — activity without evidence until then.",
          src: socialSearchDemandPlatformBridge,
          alt: 'A hand plugging a glowing cable from a phone showing a stack of scrolling video tiles into a laptop displaying a single search bar, with a small spark of light where the connection completes.',
        },
        { kind: 'heading', text: '2. Read the report before you post anything new' },
        {
          kind: 'paragraph',
          text: "Once verified, the property's Performance report breaks impressions and clicks down the same way it already does for your website — by query, by page (in this case, by video), and by date. Sort by impressions and look for videos still generating search interest weeks after they were posted; **that's the signal a topic has staying power beyond the scroll-past engagement a platform's own analytics measures.**",
        },
        { kind: 'heading', text: '3. Cross-reference topics, not just totals' },
        {
          kind: 'paragraph',
          text: "The number that matters isn't total views — it's which specific topics, dishes, projects, or before-and-afters show up generating Google search impressions and which don't. A home improvement business posting kitchen remodels and bathroom remodels can now see, for the first time, whether one category is quietly driving searches for the business name while the other collects views and nothing else. **Redirect next month's content calendar toward whatever the data says is actually working, not whatever performed best inside the app itself.**",
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Most posts just get views. A few quietly generate the searches that actually matter.',
          src: socialSearchDemandTopicSignal,
          alt: 'A grid of identical small video thumbnails with only two glowing brighter than the rest, each connected by a thin rising line to a single search bar floating above the grid.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: "Ignore anyone who tells you this replaces a Google Business Profile or a real measurement setup — platform properties add one more signal to a stack that still needs GA4, call tracking, and a profile that's actually kept current. Ignore the instinct to judge results after a week, too; Search Console needs several weeks of data before a pattern is reliable, same as it does for your website. And ignore the idea that a high view count is the win — **a video that racks up views but never shows up generating a search for your business name told you something about the platform's algorithm, not about your business's demand.**",
        },
        {
          kind: 'quote',
          text: 'A viral video that never turns into a search for your name is entertainment, not marketing.',
        },
        {
          kind: 'paragraph',
          text: "None of this requires new content, a new agency, or a bigger budget — it's ten minutes connecting accounts you already post from to a tool you already have installed. For a broader read on where else your Google presence has gaps, the [local SEO checklist](/blog/local-seo-checklist-dfw) we run before recommending paid ads to any DFW client covers the six things platform properties won't catch.",
        },
        {
          kind: 'paragraph',
          text: "If nobody on your team checks a report like this on a regular schedule, that's usually a sign no one's watching the marketing system as a whole — which is exactly what the [Diagnostic](/diagnostic) is built to find in a week, and what our [ongoing marketing systems](/systems) exist to keep watching after.",
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'El 29 de julio de 2026, Google lanzó sin hacer ruido algo que los dueños de negocio en Dallas–Fort Worth llevaban años pidiendo: una forma de comprobar si una publicación en redes sociales de verdad hizo que alguien buscara tu negocio en Google. La función se llama propiedades de plataforma y vive dentro de Search Console, la herramienta gratuita que la mayoría de los negocios ya tiene instalada pero casi nunca abre. Vincula una cuenta de Instagram, TikTok, YouTube o X como propiedad de plataforma, y Search Console empieza a reportar las impresiones y los clics que generan esos videos específicos dentro de Google Search, Discover y Google News, no solo dentro de la app social.',
        },
        {
          kind: 'paragraph',
          text: 'El 18 de agosto, Search Engine Land confirmó lo que la función apenas insinuaba tres semanas antes: esto no es un panel más de métricas de vanidad pegado a Search Console. **Es la primera herramienta que conecta una publicación específica de redes sociales con una búsqueda específica que alguien tecleó después en Google**, cerrando una brecha que ha obligado a los mercadólogos a adivinar durante una década si las redes sociales y el tráfico de búsqueda tenían algo que ver entre sí.',
        },
        { kind: 'heading', text: 'Por qué importa para los negocios de Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'Todo restaurante, med spa y negocio de remodelación en DFW al que le han dicho que "sea más activo en redes sociales" ha corrido el mismo experimento a ciegas: publicar seguido, acumular vistas y likes, y esperar que algo de esa atención termine convertida en clientes que entran por la puerta. Nunca hubo forma de comprobar si de verdad pasaba — las métricas de interacción viven dentro del panel de cada plataforma, aisladas de cualquier cosa que Google reporte sobre tu negocio.',
        },
        {
          kind: 'paragraph',
          text: 'Ese punto ciego ha salido caro en un mercado tan saturado. DFW tiene más restaurantes, med spas y contratistas de remodelación compitiendo por la misma atención en video corto que casi cualquier otra ciudad del país, así que muchos negocios llevan meses pagándole a alguien — un empleado, un freelancer, una agencia — para producir contenido sin ninguna respuesta real a la única pregunta que decide si vale la pena seguir: ¿esto de verdad trajo un cliente, o nada más rindió bien dentro de una app que no tiene idea de cuánto vale un cliente para ti?',
        },
        {
          kind: 'paragraph',
          text: 'Lo vimos de cerca con Perreando Hotdog, un cliente restaurantero de DFW cuya campaña de video corto logró 292,000 vistas orgánicas en 90 días sin gastar un dólar en anuncios. Es un resultado real bajo cualquier medida — pero en ese momento no había forma de mostrar cuántas de esas vistas se convirtieron en alguien tecleando el nombre del restaurante en Google esa misma semana. **Las propiedades de plataforma exponen esa conexión por primera vez, para cualquier negocio dispuesto a invertir diez minutos en configurarla.**',
        },
        { kind: 'heading', text: 'Qué hacer esta semana' },
        { kind: 'heading', text: '1. Vincula tus propiedades de plataforma' },
        {
          kind: 'paragraph',
          text: 'En Search Console, entra a la configuración de la propiedad y agrega una propiedad de plataforma por cada cuenta social desde la que tu negocio publica activamente — Instagram, TikTok, YouTube y X están soportadas. Cada plataforma pide su propio paso de verificación, normalmente un código en tu biografía o en un sitio vinculado, así que calcula quince minutos por cuenta, no por negocio. Un med spa que corre Instagram y TikTok, o un contratista de remodelación que corre TikTok y YouTube, debe esperar dos configuraciones separadas, no una. **Haz esto antes de decidir si las redes sociales valen el tiempo que toma producirlas — no puedes medir lo que nunca conectaste.**',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'La cuenta solo empieza a reportar una vez conectada — antes de eso, es actividad sin evidencia.',
          src: socialSearchDemandPlatformBridge,
          alt: 'Una mano conectando un cable brillante desde un teléfono que muestra una pila de videos en miniatura hacia una laptop con una sola barra de búsqueda, con una pequeña chispa de luz donde se completa la conexión.',
        },
        { kind: 'heading', text: '2. Lee el reporte antes de publicar algo nuevo' },
        {
          kind: 'paragraph',
          text: 'Una vez verificada, el reporte de Rendimiento de la propiedad desglosa impresiones y clics de la misma forma en que ya lo hace para tu sitio web — por consulta, por página (en este caso, por video) y por fecha. Ordena por impresiones y busca los videos que siguen generando interés de búsqueda semanas después de publicados; **esa es la señal de que un tema tiene permanencia más allá del scroll rápido que mide el propio panel de la plataforma.**',
        },
        { kind: 'heading', text: '3. Compara temas, no solo totales' },
        {
          kind: 'paragraph',
          text: 'El número que importa no es el total de vistas — es qué temas, platillos, proyectos o antes-y-después específicos aparecen generando impresiones de búsqueda en Google y cuáles no. Un negocio de remodelación que publica cocinas y baños remodelados puede ver, por primera vez, si una categoría está generando búsquedas del nombre del negocio calladamente mientras la otra solo junta vistas y nada más. **Redirige el calendario de contenido del próximo mes hacia lo que los datos digan que de verdad funciona, no hacia lo que mejor rindió dentro de la propia app.**',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'La mayoría de las publicaciones solo generan vistas. Unas pocas generan, sin ruido, las búsquedas que de verdad importan.',
          src: socialSearchDemandTopicSignal,
          alt: 'Una cuadrícula de miniaturas de video idénticas con solo dos brillando más que el resto, cada una conectada por una línea ascendente a una sola barra de búsqueda flotando arriba de la cuadrícula.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'Ignora a quien te diga que esto reemplaza un Perfil de Negocio de Google o una configuración de medición completa — las propiedades de plataforma agregan una señal más a un sistema que sigue necesitando GA4, rastreo de llamadas y un perfil que de verdad se mantenga al día. Ignora también el impulso de juzgar resultados después de una semana; Search Console necesita varias semanas de datos antes de que un patrón sea confiable, igual que con tu sitio web. Y ignora la idea de que un conteo alto de vistas es la victoria — **un video que acumula vistas pero nunca aparece generando una búsqueda de tu nombre te dijo algo sobre el algoritmo de la plataforma, no sobre la demanda de tu negocio.**',
        },
        {
          kind: 'quote',
          text: 'Un video viral que nunca se convierte en una búsqueda de tu nombre es entretenimiento, no marketing.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto pide contenido nuevo, otra agencia ni más presupuesto — son diez minutos vinculando cuentas desde las que ya publicas a una herramienta que ya tienes instalada. Para una revisión más amplia de dónde más tiene huecos tu presencia en Google, el [checklist de SEO local](/blog/local-seo-checklist-dfw) que revisamos antes de recomendar anuncios pagados a cualquier cliente en DFW cubre las seis cosas que las propiedades de plataforma no van a detectar.',
        },
        {
          kind: 'paragraph',
          text: 'Si nadie en tu equipo revisa un reporte así con calendario fijo, normalmente es señal de que nadie está vigilando el sistema de marketing completo — que es justo lo que el [Diagnóstico](/diagnostic) está hecho para encontrar en una semana, y lo que nuestros [sistemas de marketing continuo](/systems) existen para seguir vigilando después.',
        },
      ],
    },
  },
  {
    slug: { en: 'dormant-client-list-dallas', es: 'lista-de-clientes-dormida-dallas' },
    title: {
      en: 'Your dormant client list is worth more than your next Dallas ad campaign',
      es: 'Tu lista de clientes dormida vale más que tu próxima campaña de anuncios en Dallas',
    },
    excerpt: {
      en: 'Most Dallas businesses have a list of past clients and old leads they haven’t touched in months. Here’s the exact system to reactivate it — no new ad spend required.',
      es: 'La mayoría de los negocios en Dallas tienen una lista de clientes pasados y leads viejos que no han tocado en meses. Este es el sistema exacto para reactivarla — sin gastar un dólar más en anuncios.',
    },
    category: 'web-conversion',
    publishedAt: '2026-09-03',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'clarity',
    coverImage: dormantClientListCover,
    coverAlt: {
      en: 'A dusty filing box left slightly open on a shelf, with a single warm light glowing from inside while the rest of the room stays dim.',
      es: 'Una caja de archivos polvorienta entreabierta sobre un estante, con una sola luz cálida brillando desde adentro mientras el resto del cuarto permanece oscuro.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Reactivate Your Dormant Client List in Dallas | Astratta',
      es: 'Reactiva tu Lista de Clientes Dormida en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Your old client list in Dallas isn’t dead — it’s just never been messaged. Here’s the four-step system DFW businesses use to reactivate it without new ad spend.',
      es: 'Tu lista de clientes en Dallas no está muerta, solo nunca le has escrito. Este es el sistema de cuatro pasos para reactivarla sin gastar más en anuncios.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Every [real estate agent](/industries/real-estate), restaurant owner and contractor we talk to in Dallas says some version of the same thing: business is fine when a referral shows up, slow when it doesn’t, and the list of past clients and old leads sitting in a phone or a spreadsheet hasn’t been opened in months. Nobody deletes that list. Nobody uses it either. **A DFW real estate agent depending only on referrals is one slow quarter away from an empty pipeline, and the fastest way to fill it isn’t a new lead source — it’s the one already sitting untouched.**',
        },
        { kind: 'heading', text: 'The list isn’t the problem — the silence is' },
        {
          kind: 'paragraph',
          text: 'The instinct is to treat an old client list as a record of what already happened, not as a source of what could happen next. **A contact who already bought from you, or who inquired six months ago and went quiet, costs nothing to reach again and converts at a fraction of what a brand-new lead costs — but only if something actually reaches them.** Without a system that reaches out on a schedule, that list just ages. It’s common to find DFW businesses sitting on lists of several hundred contacts — sometimes as many as 800 — that haven’t heard from the business in over a year. That’s not a marketing failure so much as a follow-up failure: the sale happened, and then nothing happened after.',
        },
        { kind: 'heading', text: 'The fix, in four steps' },
        { kind: 'heading', text: '1. Put every contact in one place' },
        {
          kind: 'paragraph',
          text: 'Past clients usually live in three or four places at once: a phone’s contact list, an email inbox, a point-of-sale or booking system, and a spreadsheet someone started once and abandoned. **None of those systems can send a scheduled message on their own, so the first step is exporting all of them into one CRM or, at minimum, one spreadsheet that can be filtered and sorted.** Free tiers of tools like HubSpot, or a Google Sheet with a mail-merge add-on, are enough to start; the goal isn’t the software, it’s having one list instead of four.',
        },
        { kind: 'heading', text: '2. Get explicit permission before sending anything' },
        {
          kind: 'paragraph',
          text: 'Before texting anyone on that list, confirm they agreed to receive messages from the business — a booking form, a past purchase, or a sign-up counts; a scraped or purchased list does not. **Sending unsolicited marketing texts in the U.S. carries real legal exposure under the TCPA, so build a short opt-in step — a reply-YES text or a checkbox at checkout — into the list before any campaign goes out.** This step also improves results: people who opted in open and respond at a much higher rate than people who never agreed to hear from the business.',
        },
        { kind: 'heading', text: '3. Build one automated win-back sequence' },
        {
          kind: 'paragraph',
          text: 'A single blast to the whole list — “we miss you, come back” — reads as generic and gets ignored. **A short sequence of three or four messages spaced a few days apart, each with a specific reason to act now, consistently outperforms one email sent once.** Most CRMs and email tools include a basic automation builder for exactly this; it needs setting up once, and then it runs on every contact who goes quiet for a set period, without anyone remembering to send it manually.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'One list, one CRM, one sequence that runs without anyone remembering to send it.',
          src: dormantClientListConsolidate,
          alt: 'Several tangled paper trails — a phone, a receipt roll, a notebook — being gathered into a single glowing ledger.',
        },
        { kind: 'heading', text: '4. Time the offer to the slowest hours, not the busiest' },
        {
          kind: 'paragraph',
          text: 'The instinct is to send the win-back offer whenever it’s convenient to write it. **The offer works harder when it’s timed to fill a specific gap — a Tuesday afternoon, a Wednesday lunch shift, a mid-month lull — because it’s solving a real capacity problem instead of just asking for attention.** Look at a booking calendar or reservation system for the slowest recurring block, and schedule the offer to arrive two or three days before it, not the morning of.',
        },
        { kind: 'heading', text: 'How to measure it' },
        {
          kind: 'paragraph',
          text: 'Two numbers say whether this is working, and both live in the CRM or booking system report, not in a gut feeling. **Reactivation rate — the percentage of contacted dormant contacts who book or buy again — shows whether the sequence itself is working; 90-day repeat rate shows whether they stay past the first visit back.** Track both by the specific offer sent, not just in aggregate, so it’s clear which message actually pulled people back versus which one just added to the noise. Even a modest reactivation rate on a list of several hundred contacts produces real appointments that nobody had to pay a single ad dollar to generate — that’s the number worth reporting to the owner, not the raw size of the list.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'The list’s size doesn’t matter. Its reactivation rate does.',
          src: dormantClientListReactivation,
          alt: 'A flat signal line on a monitor spiking upward in one bright section while the rest of the line stays dim.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t send one blast and consider the list finished — a single email or text is an event, not a system, and a cold list needs more than one touch before a response curve shows up. **Don’t skip the opt-in step to save time — a spam complaint or a carrier block affects deliverability for every future message, not just the one that triggered it.** And don’t keep messaging contacts who never respond after two or three attempts — remove them from the active sequence so the list stays clean and the engagement rate reflects the people actually worth reaching.',
        },
        {
          kind: 'quote',
          text: 'A list nobody messages isn’t an asset. It’s a record of customers who used to know your name.',
        },
        {
          kind: 'paragraph',
          text: 'None of this requires new ad spend or a rebuilt website — it requires exporting a list that already exists and setting up a sequence that runs itself. If the gap turns out to be broader than one dormant list — no CRM at all, no tracking on the booking calendar, no consistent way to see where leads actually come from — the [Growth Score](/growth-score) is a four-minute way to see where the rest of the system stands. And if the fix needs more structure than a weekend can build, that’s exactly what the [Diagnostic](/diagnostic) exists to map out in a week.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Todo [agente de bienes raíces](/industries/real-estate), dueño de restaurante y contratista con el que hablamos en Dallas dice alguna versión de lo mismo: el negocio va bien cuando llega un referido, va lento cuando no llega, y la lista de clientes pasados y leads viejos que vive en un teléfono o una hoja de cálculo no se ha abierto en meses. Nadie borra esa lista. Tampoco nadie la usa. **Un agente de bienes raíces en DFW que depende solo de referidos está a un trimestre lento de quedarse sin pipeline, y la forma más rápida de llenarlo no es una fuente de leads nueva — es la que ya tiene guardada sin tocar.**',
        },
        { kind: 'heading', text: 'La lista no es el problema — el silencio sí' },
        {
          kind: 'paragraph',
          text: 'El instinto es tratar una lista vieja de clientes como un registro de lo que ya pasó, no como una fuente de lo que podría pasar después. **Un contacto que ya te compró, o que preguntó hace seis meses y dejó de responder, no cuesta nada volver a contactarlo y convierte a una fracción de lo que cuesta un lead completamente nuevo — pero solo si algo realmente llega hasta él.** Sin un sistema que le escriba con calendario fijo, esa lista simplemente envejece. Es común encontrar negocios de DFW con listas de varios cientos de contactos — a veces hasta 800 — que no han sabido nada del negocio en más de un año. Eso no es tanto una falla de marketing como una falla de seguimiento: la venta ocurrió, y después no ocurrió nada más.',
        },
        { kind: 'heading', text: 'El arreglo, en cuatro pasos' },
        { kind: 'heading', text: '1. Junta todos los contactos en un solo lugar' },
        {
          kind: 'paragraph',
          text: 'Los clientes pasados normalmente viven en tres o cuatro lugares a la vez: la lista de contactos de un teléfono, una bandeja de correo, un sistema de punto de venta o de citas, y una hoja de cálculo que alguien empezó una vez y abandonó. **Ninguno de esos sistemas puede enviar un mensaje programado por su cuenta, así que el primer paso es exportar todo eso a un solo CRM o, como mínimo, una sola hoja de cálculo que se pueda filtrar y ordenar.** Las versiones gratuitas de herramientas como HubSpot, o un Google Sheet con un complemento de combinación de correspondencia, alcanzan para empezar; el objetivo no es el software, es tener una sola lista en lugar de cuatro.',
        },
        { kind: 'heading', text: '2. Consigue permiso explícito antes de enviar nada' },
        {
          kind: 'paragraph',
          text: 'Antes de mandarle un mensaje de texto a cualquiera de esa lista, confirma que esa persona aceptó recibir mensajes del negocio — un formulario de reserva, una compra anterior o un registro cuentan; una lista comprada o extraída de otro lado no. **Enviar mensajes de marketing sin consentimiento en Estados Unidos tiene exposición legal real bajo la TCPA, así que arma un paso corto de opt-in — un texto de responde-SÍ o una casilla al pagar — antes de que salga cualquier campaña.** Este paso también mejora los resultados: la gente que dio su permiso abre y responde a una tasa mucho más alta que la que nunca aceptó saber del negocio.',
        },
        { kind: 'heading', text: '3. Arma una sola secuencia automatizada de reactivación' },
        {
          kind: 'paragraph',
          text: 'Un solo envío masivo a toda la lista — “te extrañamos, vuelve” — se lee genérico y se ignora. **Una secuencia corta de tres o cuatro mensajes espaciados unos días, cada uno con una razón específica para actuar ahora, supera de forma consistente a un solo correo enviado una vez.** La mayoría de los CRM y las herramientas de correo incluyen un armador básico de automatizaciones justo para esto; se configura una vez, y después corre solo con cada contacto que queda en silencio durante un periodo definido, sin que nadie tenga que acordarse de enviarlo a mano.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Una sola lista, un solo CRM, una secuencia que corre sin que nadie tenga que acordarse de enviarla.',
          src: dormantClientListConsolidate,
          alt: 'Varios rastros de papel enredados — un teléfono, un rollo de recibos, una libreta — siendo reunidos en un solo libro de contactos brillante.',
        },
        { kind: 'heading', text: '4. Programa la oferta para las horas más lentas, no las más ocupadas' },
        {
          kind: 'paragraph',
          text: 'El instinto es mandar la oferta de reactivación cuando sea conveniente escribirla. **La oferta funciona mejor cuando está programada para llenar un hueco específico — un martes en la tarde, el turno de almuerzo de un miércoles, una quincena floja — porque está resolviendo un problema real de capacidad en lugar de solo pedir atención.** Revisa el calendario de citas o de reservaciones para encontrar el bloque más lento y recurrente, y programa la oferta para que llegue dos o tres días antes, no la mañana del mismo día.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Dos números dicen si esto está funcionando, y ambos viven en el reporte del CRM o del sistema de citas, no en una corazonada. **La tasa de reactivación — el porcentaje de contactos dormidos contactados que vuelven a agendar o comprar — muestra si la secuencia en sí está funcionando; la tasa de repetición a 90 días muestra si se quedan después de esa primera vuelta.** Mide ambas por oferta específica enviada, no solo en conjunto, para que quede claro qué mensaje realmente trajo gente de vuelta y cuál solo agregó ruido. Incluso una tasa de reactivación modesta sobre una lista de varios cientos de contactos produce citas reales que no costaron un solo dólar en anuncios — ese es el número que vale la pena reportarle al dueño, no el tamaño bruto de la lista.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'El tamaño de la lista no importa. Su tasa de reactivación sí.',
          src: dormantClientListReactivation,
          alt: 'Una línea de señal plana en un monitor que se dispara hacia arriba en una sola sección brillante mientras el resto se mantiene apagado.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No mandes un solo envío masivo y des la lista por resuelta — un correo o un texto es un evento, no un sistema, y una lista fría necesita más de un contacto antes de que aparezca cualquier curva de respuesta. **No te saltes el paso de opt-in para ahorrar tiempo — una queja de spam o un bloqueo del operador afecta la entrega de todos los mensajes futuros, no solo del que lo provocó.** Y no sigas escribiéndole a los contactos que nunca responden después de dos o tres intentos — sácalos de la secuencia activa para que la lista se mantenga limpia y la tasa de interacción refleje a la gente que de verdad vale la pena contactar.',
        },
        {
          kind: 'quote',
          text: 'Una lista a la que nadie le escribe no es un activo. Es el registro de clientes que alguna vez supieron tu nombre.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto pide más presupuesto en anuncios ni un sitio web nuevo — pide exportar una lista que ya existe y armar una secuencia que corra sola. Si el hueco resulta ser más grande que una sola lista dormida — sin CRM, sin rastreo en el calendario de citas, sin forma consistente de ver de dónde vienen los leads — el [Growth Score](/growth-score) es una forma de cuatro minutos de ver en qué está parado el resto del sistema. Y si el arreglo necesita más estructura de la que se arma en un fin de semana, para eso existe el [Diagnóstico](/diagnostic): para mapearlo en una semana.',
        },
      ],
    },
  },
  {
    slug: { en: 'google-ads-language-targeting-dallas', es: 'fin-segmentacion-idioma-google-ads-dallas' },
    title: {
      en: 'Google Ads just deleted the language switch on your Dallas campaigns',
      es: 'Google le quitó el filtro de idioma a tus campañas de Dallas',
    },
    excerpt: {
      en: 'Starting in late September, Google Ads drops the campaign-level language setting on Search and Performance Max — matching runs on your ad copy and landing page instead of a checkbox. Here’s what Dallas–Fort Worth advertisers reaching Spanish-speaking customers should check first.',
      es: 'Desde finales de septiembre, Google Ads elimina la configuración de idioma a nivel de campaña en Búsqueda y Performance Max — el filtro pasa a depender del texto de tus anuncios y tu página de aterrizaje, no de una casilla. Esto es lo que debe revisar primero un anunciante en Dallas–Fort Worth que le habla a clientes hispanohablantes.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-09-08',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: googleAdsLangCover,
    coverAlt: {
      en: 'A hand unscrewing a valve marked with two small flags from a control panel, while the two streams it used to keep apart begin merging into one shared pipe below.',
      es: 'Una mano desatornillando una válvula marcada con dos banderitas de un panel de control, mientras las dos corrientes que antes mantenía separadas empiezan a mezclarse en un mismo tubo debajo.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Google Ads Drops Language Targeting in Dallas | Astratta',
      es: 'Google Ads Quita el Filtro de Idioma en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Google Ads drops the language-targeting setting on Search campaigns in late September. What Dallas advertisers reaching Spanish speakers should check first.',
      es: 'Google Ads elimina el filtro de idioma en Búsqueda a finales de septiembre. Esto debe revisar primero un anunciante en Dallas que le habla a hispanohablantes.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Starting in late September 2026, Google Ads is deleting the language-targeting setting that Search campaigns have used for over a decade — and the same setting disappears from the Search inventory inside Performance Max. If your Dallas–Fort Worth business runs a campaign labeled “Spanish” to reach local customers, the dropdown that made that label mean anything is going away.',
        },
        {
          kind: 'paragraph',
          text: 'Google confirmed the change in August: once it rolls out, ad matching runs on the language Google reads in your actual ad copy and landing page, combined with its own signal for which languages a given searcher understands. **There’s no override left to configure — the only lever that still exists is what your ad and your page genuinely say.** The change only touches Search campaigns and the Search inventory inside Performance Max; Display, YouTube, and Discovery keep their existing language settings untouched, but for most DFW service businesses, Search is exactly where the ad budget lives.',
        },
        { kind: 'heading', text: 'Why this matters for Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'DFW has one of the largest Spanish-speaking populations of any metro in the country, and a lot of home service, med spa, and legal accounts here run a second “Spanish” campaign specifically to reach it — usually because Spanish keywords carry a lower cost per click than the English side of the same account. **For a lot of those accounts, the language setting was the only thing actually separating the Spanish campaign from the English one; the ad copy underneath was a light translation, at best.**',
        },
        {
          kind: 'paragraph',
          text: 'Once the setting disappears, that gap closes. A campaign whose headlines are barely translated and whose landing page still renders in English no longer has anything telling Google it’s different from the main campaign — it just becomes another English-language ad competing in the general auction, at the general price, while still reporting up under a “Spanish” label that no longer means what it used to.',
        },
        { kind: 'heading', text: '1. Audit whether your Spanish campaigns are actually written in Spanish' },
        {
          kind: 'paragraph',
          text: 'Open every ad group under a Spanish-labeled campaign and read the headlines and descriptions the way a customer would — not the campaign name, the actual text. **A campaign that translates only the keywords but leaves the ad copy in English was never really targeting Spanish speakers; it was targeting a lower price, and that price is going away.** If the copy is thin, rewrite it in Spanish that a customer in Oak Cliff or Grand Prairie would actually recognize as their own, not a direct translation of the English version.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'The label on a campaign says nothing anymore. What the ad copy actually says is the only signal left.',
          src: googleAdsLangAdCopyAudit,
          alt: 'A magnifying glass hovering over a row of ad-copy cards on a wall; one card is sharp and glowing with a distinct pattern while the others sit flat and identical despite different labels above them.',
        },
        { kind: 'heading', text: '2. Check what your landing page actually renders' },
        {
          kind: 'paragraph',
          text: 'Landing page language just became a much stronger signal than it used to be, because it’s now one of the only signals left. Open the page your Spanish traffic lands on in an incognito window and read it top to bottom. If it’s an English page with a language-switcher widget nobody clicks, or an English-language tag buried in its code sitting under Spanish content, that mismatch is exactly the kind of thing Google’s matching will start reading literally. **A landing page that says one thing in its code and another in its copy is now actively working against the campaign pointing at it.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'A page that says one thing in its code and another in its copy is now working against the campaign pointing at it.',
          src: googleAdsLangLandingMirror,
          alt: 'A hand smoothing the seam between two welcome mats of different patterns at a doorway threshold so they align into one continuous mat, with a small tag glowing at the door frame.',
        },
        { kind: 'heading', text: '3. Watch cost per lead by language over the next few weeks' },
        {
          kind: 'paragraph',
          text: 'Once the change rolls out, pull cost per lead and lead quality for your Spanish-facing campaigns weekly instead of monthly for a while. An account with genuinely bilingual ad copy and a real Spanish landing page should barely move. **An account that was leaning on the setting alone will show it fast** — either cost per lead climbs, or leads start showing up who can’t actually have the conversation your team is set up to have in Spanish.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Ignore anything calling this the end of bilingual advertising — it isn’t; Google still matches by language, it just reads the signal from your content instead of a checkbox. Ignore advice to rebuild a parallel campaign structure to simulate the old setting — Google has said no structural change is required, only better content. **And ignore the temptation to just run one English campaign and let the algorithm figure out who understands Spanish — without real Spanish content for it to read, there’s no signal left for the algorithm to work with at all.**',
        },
        {
          kind: 'quote',
          text: 'A “Spanish campaign” whose ad copy and landing page were quietly written in English wasn’t targeting a language — it was targeting a lower price. That price is going away in late September.',
        },
        {
          kind: 'paragraph',
          text: 'None of this requires an account rebuild. It’s an hour of reading: pull up every campaign with “Spanish” in the name, read the actual headlines out loud, and open the landing page in an incognito window. If nobody on your team is tracking Google Ads changes like this one as they roll out, that’s exactly the kind of drift our [ongoing marketing systems](/systems) are built to catch before it shows up as a lead who can’t understand the person answering your phone.',
        },
        {
          kind: 'paragraph',
          text: 'If the honest answer is that you don’t have a real Spanish-language landing page — just an English one that Spanish traffic gets pointed at — that’s not a Google Ads fix, it’s a [Foundation](/foundation)-level website gap this change is about to expose. And if you’re not sure whether your account has other blind spots like this one, the [Diagnostic](/diagnostic) is a week-long, human review built to find them before they cost real budget — the same kind of drift showed up in [Target CPA and ROAS campaigns back in August](/blog/google-ads-target-overperformance-dallas).',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Desde finales de septiembre de 2026, Google Ads elimina la configuración de idioma que las campañas de Búsqueda han usado por más de una década — y desaparece también del inventario de Búsqueda dentro de Performance Max. Si tu negocio en Dallas–Fort Worth corre una campaña etiquetada “Español” para llegarle a tu clientela local, el menú que le daba sentido a esa etiqueta está a punto de desaparecer.',
        },
        {
          kind: 'paragraph',
          text: 'Google confirmó el cambio en agosto: una vez activo, la coincidencia de anuncios corre sobre el idioma que Google lee en el texto real de tu anuncio y tu página de aterrizaje, combinado con su propia señal de qué idiomas entiende quien busca. **Ya no queda ninguna casilla que configurar — lo único que sigue funcionando como filtro es lo que tu anuncio y tu página dicen de verdad.** El cambio solo toca campañas de Búsqueda y el inventario de Búsqueda dentro de Performance Max; Display, YouTube y Discovery mantienen su configuración de idioma intacta, pero en la mayoría de los negocios de servicios en DFW, Búsqueda es justo donde vive el presupuesto de anuncios.',
        },
        { kind: 'heading', text: 'Por qué importa para Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'DFW tiene una de las poblaciones hispanohablantes más grandes de cualquier área metropolitana del país, y muchas cuentas de servicios para el hogar, med spas y despachos legales corren aquí una segunda campaña “en español” específicamente para llegarle — casi siempre porque las palabras clave en español cuestan menos por clic que el lado en inglés de la misma cuenta. **En muchas de esas cuentas, la configuración de idioma era lo único que de verdad separaba la campaña en español de la campaña en inglés; el texto del anuncio, en el mejor de los casos, era una traducción ligera.**',
        },
        {
          kind: 'paragraph',
          text: 'Cuando la configuración desaparece, esa separación se cierra sola. Una campaña con encabezados apenas traducidos y una página de aterrizaje que sigue mostrándose en inglés ya no tiene nada que le diga a Google que es distinta de la campaña principal — se convierte en un anuncio en inglés más, compitiendo en la subasta general al precio general, mientras sigue reportando bajo una etiqueta “en español” que ya no significa lo que significaba.',
        },
        { kind: 'heading', text: '1. Audita si tus campañas en español están de verdad escritas en español' },
        {
          kind: 'paragraph',
          text: 'Abre cada grupo de anuncios bajo una campaña etiquetada en español y lee los encabezados y descripciones como los leería un cliente — no el nombre de la campaña, el texto real. **Una campaña que solo traduce las palabras clave pero deja el texto del anuncio en inglés nunca estuvo dirigida de verdad a hispanohablantes; estaba apuntando a un precio más bajo, y ese precio está a punto de desaparecer.** Si el texto es débil, reescríbelo en un español que un cliente de Oak Cliff o Grand Prairie reconozca como propio, no como la traducción directa de la versión en inglés.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'La etiqueta de una campaña ya no dice nada. Lo único que importa es lo que el texto del anuncio dice de verdad.',
          src: googleAdsLangAdCopyAudit,
          alt: 'Una lupa sobre una fila de tarjetas de texto publicitario en una pared; una tarjeta se ve nítida y brillante con un patrón distinto mientras las demás se ven planas e idénticas a pesar de tener etiquetas diferentes arriba.',
        },
        { kind: 'heading', text: '2. Revisa qué muestra de verdad tu página de aterrizaje' },
        {
          kind: 'paragraph',
          text: 'El idioma de la página de aterrizaje se volvió una señal mucho más fuerte de lo que era, porque ahora es prácticamente la única que queda. Abre en una ventana de incógnito la página a la que llega tu tráfico en español y léela de arriba a abajo. Si es una página en inglés con un selector de idioma que nadie toca, o una etiqueta en inglés escondida en su código debajo de contenido en español, ese desajuste es justo el tipo de cosa que la coincidencia de Google empezará a leer de forma literal. **Una página que dice una cosa en su código y otra en su contenido ahora trabaja en contra de la campaña que apunta hacia ella.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Una página que dice una cosa en su código y otra en su contenido ahora trabaja en contra de la campaña que apunta hacia ella.',
          src: googleAdsLangLandingMirror,
          alt: 'Una mano alisando la unión entre dos tapetes de entrada con patrones distintos en el umbral de una puerta para que queden alineados como uno solo, con una pequeña etiqueta brillando en el marco de la puerta.',
        },
        { kind: 'heading', text: '3. Vigila el costo por lead por idioma durante las próximas semanas' },
        {
          kind: 'paragraph',
          text: 'Cuando el cambio entre en vigor, saca el costo por lead y la calidad del lead de tus campañas en español cada semana en lugar de cada mes, por un tiempo. Una cuenta con anuncios genuinamente bilingües y una página real en español debería casi no moverse. **Una cuenta que dependía solo de la configuración lo va a mostrar rápido** — o sube el costo por lead, o empiezan a llegar leads que en realidad no pueden sostener la conversación que tu equipo tiene preparada en español.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'Ignora a quien diga que esto es el fin de la publicidad bilingüe — no lo es; Google sigue emparejando por idioma, solo que ahora lee la señal en tu contenido en lugar de en una casilla. Ignora el consejo de reconstruir una estructura de campañas paralela para simular la configuración anterior — Google ya dijo que no hace falta ningún cambio estructural, solo mejor contenido. **Y evita la tentación de correr una sola campaña en inglés y dejar que el algoritmo adivine quién entiende español — sin contenido real en español que leer, no le queda ninguna señal con la cual trabajar.**',
        },
        {
          kind: 'quote',
          text: 'Una “campaña en español” cuyo anuncio y página estaban en realidad escritos en inglés nunca apuntó a un idioma — apuntó a un precio más bajo. Ese precio desaparece a finales de septiembre.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto pide reconstruir la cuenta. Es una hora de lectura: abre cada campaña con “español” en el nombre, lee los encabezados en voz alta, y abre la página de aterrizaje en una ventana de incógnito. Si nadie de tu equipo está revisando cambios de Google Ads como este a medida que salen, ese es justo el tipo de desvío que nuestros [sistemas de marketing continuo](/systems) están hechos para atrapar antes de que se convierta en un lead que no puede entender a la persona que contesta el teléfono.',
        },
        {
          kind: 'paragraph',
          text: 'Si la respuesta honesta es que no tienes una página de aterrizaje de verdad en español — solo una en inglés hacia la que apunta todo tu tráfico hispano — eso no se arregla en Google Ads, es un hueco de sitio web nivel [Foundation](/foundation) que este cambio está a punto de exponer. Y si no sabes si tu cuenta tiene otros puntos ciegos como este, el [Diagnóstico](/diagnostic) es una revisión humana de una semana hecha para encontrarlos antes de que cuesten presupuesto real — un desvío parecido apareció en [las campañas con CPA y ROAS objetivo en agosto](/blog/google-ads-target-overperformance-dallas).',
        },
      ],
    },
  },
  {
    slug: { en: 'outdated-google-profile-dfw', es: 'perfil-google-desactualizado-dfw' },
    title: {
      en: 'Your Google Business Profile in Dallas might still belong to the old owner',
      es: 'Tu perfil de Google en Dallas podría seguir siendo del dueño anterior',
    },
    excerpt: {
      en: 'Old category, dead attributes, a duplicate listing from a previous owner — a Google Business Profile accumulates data nobody reviews. Here’s the four-step, no-agency audit and the exact metric that proves it worked.',
      es: 'Categoría vieja, atributos heredados, una ficha duplicada del dueño anterior — un Perfil de Negocio de Google acumula datos que nadie revisa. Esta es la auditoría de cuatro pasos sin agencia y la métrica exacta que prueba que funcionó.',
    },
    category: 'web-conversion',
    publishedAt: '2026-09-10',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-secondary/20 to-primary/20',
    coverVariant: 'insight',
    coverImage: outdatedGoogleProfileCover,
    coverAlt: {
      en: 'A bright orange map pin standing on a storefront silhouette, with the faint outline of an older, different storefront barely visible underneath it.',
      es: 'Un marcador de mapa naranja brillante sobre la silueta de una fachada de negocio, con el contorno tenue de una fachada distinta y más antigua apenas visible debajo.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Outdated Google Profiles Cost Dallas Leads | Astratta',
      es: 'Perfiles de Google Desactualizados Cuestan Leads | Astratta',
    },
    metaDescription: {
      en: 'Your DFW Google Business Profile may still carry data from a previous owner or an old rebrand. Here’s the four-step, no-agency fix — and how to measure it.',
      es: 'Tu Perfil de Negocio de Google en Dallas podría cargar datos del dueño anterior o una marca vieja. El arreglo de cuatro pasos sin agencia — y cómo medirlo.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: '"My Google listing still says things about my business that haven’t been true in months — old hours, a service we don’t offer anymore, sometimes even the wrong category — and I have no idea who put that there or how to get rid of it." That’s the complaint we hear from more Dallas–Fort Worth business owners than almost any other about local search. It’s rarely vandalism. It’s the ordinary residue of running a real business: a category picked wrong the day the profile was first claimed, an old website that’s still live and still indexed, or a "fact" someone submitted through Google’s public edit system that nobody on your team ever reviewed.',
        },
        {
          kind: 'paragraph',
          text: 'None of that is one mistake — it’s years of small, uncoordinated edits piling up on a single Google Business Profile that was never built to be edited by more than one person. **Google treats every one of those edits as a real signal, and it has no reliable way to know which signal is current and which one is three owners, two rebrands, or one office move old.** A profile first claimed under a previous business — a different name, a different service list, a different category — keeps feeding category and attribute data into the listing long after the sign outside changed. A duplicate profile created by an old vendor, or pulled together by Google itself from a data aggregator, sits there splitting your reviews and your search authority in half without ever showing up inside your own dashboard.',
        },
        { kind: 'heading', text: '1. Search your own business the way a stranger would' },
        {
          kind: 'paragraph',
          text: 'Open an incognito window and search your business name, then search the product or service you actually sell plus your city. Write down every result: the profile you manage, any duplicate or "permanently closed" listing, any old website still ranking, any directory still showing a phone number you disconnected two years ago. **The fix starts with information you can’t get from inside your own Google account — you have to go looking for it from the outside, like a customer would.**',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'Every uncoordinated edit becomes a signal Google can’t date-stamp as current or years old.',
          src: outdatedGoogleProfileDuplicateListings,
          alt: 'Two overlapping map-pin shapes, one solid orange and one faint indigo outline behind it, connected by a thin crack running down to a shared base.',
        },
        { kind: 'heading', text: '2. Merge or close every duplicate, then fix the category on the one that survives' },
        {
          kind: 'paragraph',
          text: 'Every extra listing you find gets one of two treatments: request ownership through Google’s transfer process so you can close it yourself, or flag it with "Suggest an edit" as closed or duplicate if you can’t claim it. On the profile you keep, open the category field and check it against what the business actually does today, not what it did under the last owner or the last name. **Primary category is the single strongest local-ranking signal Google gives you, and a wrong one quietly excludes you from every search that should have found you.** While you’re in there, delete any inherited attribute that doesn’t apply anymore and use the full description field — it’s indexable text most owners leave blank.',
        },
        { kind: 'heading', text: '3. Line up your name, address, phone, and hours everywhere they appear' },
        {
          kind: 'paragraph',
          text: 'Pull up your website footer, your Google profile, your Facebook page, Yelp, and any industry directory you’re listed on, and put the business name, address, phone number, and hours side by side. **A mismatched suite number or an address still formatted the old owner’s way is enough to make automated local-search systems treat two identical businesses as two different ones.** Fix the smallest details first — "Apt" instead of "Ste," a landline that was disconnected, a holiday-hours note from a year that already ended — since those are the ones every system reads literally.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'The smallest mismatch — a suite number, a disconnected line — is the one every automated system reads literally.',
          src: outdatedGoogleProfileNapAlignment,
          alt: 'A row of four uneven rectangular tiles being nudged into alignment by a geometric hand shape, with the tile settling into place glowing orange.',
        },
        { kind: 'heading', text: '4. Put a repeat reminder on your own calendar, not Google’s' },
        {
          kind: 'paragraph',
          text: 'None of this is a one-time cleanup. Anyone can submit a public edit to your listing, competitors’ profiles drift the same way yours did, and Google periodically re-pulls data from directories you’ve never heard of. **A quarterly fifteen-minute repeat of step one is what keeps a fixed profile from quietly rotting again.** Put it on the same calendar as your bills, not on a sticky note you’ll lose.',
        },
        { kind: 'heading', text: 'How you measure it' },
        {
          kind: 'paragraph',
          text: 'Skip the temptation to judge this by one incognito search — that only shows you a single moment, and personalization can skew what you see. Instead, open Google Business Profile Manager and go to Performance. It splits your search views into "Direct" (people who searched your business name) and "Discovery" (people who searched a category, product, or service and found you anyway). Direct traffic just means people who already knew you. **Discovery search share rising week over week is the actual proof that a cleaned-up profile is now surfacing for customers who didn’t know your name yet — which is the entire point of fixing it.**',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t create a second, fresh profile to escape a messy one — that adds a new duplicate to the pile and risks Google suspending both for policy violations around duplicate listings. Don’t try to bury bad or confusing reviews under a wave of new ones; Google’s spam detection is built specifically to catch that pattern, and a suspended profile is worse than a messy one. And don’t call this "SEO" and hand it to whoever manages your ads — this is account cleanup, not a campaign, and most of it takes longer to explain to someone else than to do yourself.',
        },
        {
          kind: 'quote',
          text: 'A Google listing built from three owners’ worth of edits isn’t broken — it’s just telling the truth about all three of them at once.',
        },
        {
          kind: 'paragraph',
          text: 'None of this requires new software or a marketing contract. It’s an afternoon: search your own name like a stranger would, request the duplicates be closed, fix the category, and align the basics everywhere they appear. If your business changed hands, moved, or rebranded any time in the last few years and nobody has done this since, that’s usually where the oldest data is hiding. If nobody on your team has the time to repeat this quarterly, it’s exactly the kind of drift our [ongoing marketing systems](/systems) are built to catch before a customer finds the wrong version of your business first. And if you’re not sure whether this is your only blind spot or just the most visible one, the [Diagnostic](/diagnostic) is a week-long, human review built to find the rest — the same kind of inherited category and attribute rot we go looking for in every [local SEO checklist](/blog/local-seo-checklist-dfw) we run before a client spends a dollar on ads.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: '"Mi ficha de Google sigue diciendo cosas de mi negocio que ya no son ciertas desde hace meses — horarios viejos, un servicio que ya no ofrecemos, a veces hasta la categoría equivocada — y no tengo idea de quién puso eso ahí ni cómo quitarlo." Esa es la queja que más escuchamos de dueños de negocios en Dallas–Fort Worth sobre búsqueda local. Casi nunca es vandalismo. Es el residuo normal de tener un negocio real: una categoría mal elegida el día que se reclamó la ficha por primera vez, una página web vieja que sigue viva e indexada, o un "dato" que alguien mandó por el sistema público de edición de Google y que nadie de tu equipo revisó nunca.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de eso es un solo error — son años de ediciones pequeñas y sin coordinar amontonándose sobre un mismo Perfil de Negocio de Google que nunca se pensó para que lo editara más de una persona. **Google trata cada una de esas ediciones como una señal real, y no tiene forma confiable de saber cuál señal es la vigente y cuál tiene tres dueños, dos cambios de marca o una mudanza de encima.** Una ficha reclamada originalmente bajo otro negocio — otro nombre, otra lista de servicios, otra categoría — sigue alimentando datos de categoría y atributos a la ficha mucho después de que el letrero de afuera cambió. Una ficha duplicada creada por un proveedor anterior, o armada por el propio Google a partir de un agregador de datos, se queda ahí partiendo tus reseñas y tu autoridad de búsqueda en dos sin que nunca aparezca dentro de tu propio panel.',
        },
        { kind: 'heading', text: '1. Busca tu propio negocio como lo haría un desconocido' },
        {
          kind: 'paragraph',
          text: 'Abre una ventana de incógnito y busca el nombre de tu negocio, y después busca el producto o servicio que de verdad vendes junto con tu ciudad. Anota cada resultado: la ficha que administras, cualquier duplicado o ficha marcada como "cerrado permanentemente", cualquier página web vieja que todavía rankea, cualquier directorio que siga mostrando un teléfono que diste de baja hace dos años. **El arreglo empieza con información que no puedes conseguir desde dentro de tu propia cuenta de Google — hay que salir a buscarla desde afuera, como lo haría un cliente.**',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'Cada edición sin coordinar se vuelve una señal que Google no puede fechar como vigente o vieja.',
          src: outdatedGoogleProfileDuplicateListings,
          alt: 'Dos marcadores de mapa superpuestos, uno sólido en naranja y otro como contorno tenue en índigo detrás, conectados por una grieta delgada que baja hasta una base compartida.',
        },
        { kind: 'heading', text: '2. Fusiona o cierra cada duplicado, y arregla la categoría de la ficha que sobreviva' },
        {
          kind: 'paragraph',
          text: 'Cada ficha extra que encuentres recibe uno de dos tratos: pide la transferencia de propiedad por el proceso de Google para poder cerrarla tú mismo, o márcala con "Sugerir una edición" como cerrada o duplicada si no la puedes reclamar. En la ficha que te quede, abre el campo de categoría y revísalo contra lo que el negocio hace hoy, no lo que hacía con el dueño anterior o el nombre anterior. **La categoría principal es la señal de posicionamiento local más fuerte que te da Google, y una equivocada te saca en silencio de cada búsqueda que debería haberte encontrado.** Ya que estás ahí, borra cualquier atributo heredado que ya no aplique y usa el campo completo de descripción — es texto indexable que la mayoría de los dueños deja en blanco.',
        },
        { kind: 'heading', text: '3. Alinea nombre, dirección, teléfono y horarios en todos lados donde aparezcan' },
        {
          kind: 'paragraph',
          text: 'Abre el pie de página de tu sitio web, tu ficha de Google, tu página de Facebook, Yelp, y cualquier directorio del rubro donde aparezcas, y pon lado a lado el nombre del negocio, la dirección, el teléfono y los horarios. **Un número de suite que no coincide o una dirección que sigue formateada como la ponía el dueño anterior basta para que los sistemas automatizados de búsqueda local traten un mismo negocio como si fueran dos distintos.** Arregla primero los detalles más pequeños — "Apt" en lugar de "Ste", una línea fija que ya diste de baja, una nota de horario navideño de un año que ya pasó — porque esos son justo los que cada sistema lee de forma literal.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'El desajuste más pequeño — un número de suite, una línea dada de baja — es el que cada sistema automatizado lee de forma literal.',
          src: outdatedGoogleProfileNapAlignment,
          alt: 'Una fila de cuatro bloques rectangulares desiguales siendo alineados por una forma geométrica de mano, con el bloque que encaja brillando en naranja.',
        },
        { kind: 'heading', text: '4. Pon un recordatorio recurrente en tu propio calendario, no en el de Google' },
        {
          kind: 'paragraph',
          text: 'Nada de esto es una limpieza de una sola vez. Cualquiera puede mandar una edición pública a tu ficha, las fichas de tu competencia se desordenan igual que la tuya, y Google de vez en cuando vuelve a jalar datos de directorios de los que ni te enteraste. **Repetir el paso uno cada tres meses, quince minutos, es lo que evita que una ficha ya arreglada se vuelva a pudrir en silencio.** Ponlo en el mismo calendario que tus pagos, no en una nota que vas a perder.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Evita la tentación de juzgar esto con una sola búsqueda en incógnito — eso solo te muestra un momento y la personalización puede alterar lo que ves. En lugar de eso, abre el panel de Perfil de Negocio de Google y ve a Rendimiento. Ahí se divide tu tráfico de búsqueda entre "Directo" (gente que buscó el nombre de tu negocio) y "Descubrimiento" (gente que buscó una categoría, producto o servicio y te encontró de todas formas). El tráfico directo solo significa gente que ya te conocía. **El porcentaje de búsquedas por descubrimiento subiendo semana a semana es la prueba real de que una ficha ya limpia está apareciendo ante clientes que todavía no sabían tu nombre — que es justo el objetivo de arreglarla.**',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No crees una ficha nueva para escapar de una desordenada — eso solo suma un duplicado más al montón y arriesga que Google suspenda las dos por violar sus políticas de fichas duplicadas. No trates de enterrar reseñas malas o confusas bajo una ola de reseñas nuevas; la detección de spam de Google está hecha específicamente para atrapar ese patrón, y una ficha suspendida es peor que una desordenada. Y no le llames "SEO" a esto ni se lo entregues a quien maneja tus anuncios — esto es limpieza de cuenta, no una campaña, y a la mayoría le toma más tiempo explicárselo a otra persona que hacerlo uno mismo.',
        },
        {
          kind: 'quote',
          text: 'Una ficha de Google construida con las ediciones de tres dueños distintos no está rota — solo está diciendo la verdad sobre los tres al mismo tiempo.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto pide software nuevo ni un contrato de marketing. Es una tarde: busca tu propio nombre como lo haría un desconocido, pide que cierren los duplicados, arregla la categoría, y alinea lo básico en todos lados donde aparece. Si tu negocio cambió de dueño, se mudó o cambió de marca en los últimos años y nadie ha hecho esto desde entonces, ahí suele esconderse el dato más viejo. Si nadie de tu equipo tiene tiempo de repetirlo cada trimestre, es justo el tipo de desvío que nuestros [sistemas de marketing continuo](/systems) están hechos para atrapar antes de que un cliente encuentre primero la versión equivocada de tu negocio. Y si no sabes si este es tu único punto ciego o solo el más visible, el [Diagnóstico](/diagnostic) es una revisión humana de una semana hecha para encontrar el resto — el mismo tipo de categorías y atributos heredados que buscamos en cada [checklist de SEO local](/blog/local-seo-checklist-dfw) que revisamos antes de que un cliente gaste un dólar en anuncios.',
        },
      ],
    },
  },
  {
    slug: { en: 'google-posts-view-counts-dallas', es: 'vistas-publicaciones-google-dallas' },
    title: {
      en: 'Your Google Business Profile posts in Dallas finally have a scoreboard',
      es: 'Tus publicaciones del Perfil de Negocio de Google en Dallas por fin tienen marcador',
    },
    excerpt: {
      en: "Google brought back view counts on Business Profile Posts, three and a half years after the old metric disappeared. Here's what a Dallas–Fort Worth business should test this week, and what the number doesn't mean yet.",
      es: 'Google trajo de vuelta el conteo de vistas en las Publicaciones del Perfil de Negocio, tres años y medio después de que la métrica anterior desapareciera. Esto debe probar un negocio en Dallas–Fort Worth esta semana, y lo que el número todavía no significa.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-09-15',
    readingTime: { en: '5 min read', es: '6 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: googlePostsViewCountsCover,
    coverAlt: {
      en: 'A single beam of light cutting through fog to reveal a storefront, with a small glowing number quietly materializing inside the beam.',
      es: 'Un haz de luz que atraviesa la niebla para revelar una fachada de negocio, con un número brillante que se va formando dentro del haz.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Google Posts Now Show View Counts in Dallas | Astratta',
      es: 'Las Publicaciones de Google Ya Muestran Vistas | Astratta',
    },
    metaDescription: {
      en: "Google Business Profile Posts finally show view counts. Here's what a Dallas–Fort Worth business should test this week, and what not to read into yet.",
      es: 'Las Publicaciones del Perfil de Negocio de Google ya muestran vistas. Esto debe probar un negocio en Dallas–Fort Worth esta semana, y qué no significa todavía.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: "Google’s Business Profile dashboard quietly got back a feature agencies have wanted restored for three and a half years: view counts on individual Posts. On September 10, Google confirmed in its September Small Business Bulletin that Post-level view counts are rolling out globally, covering every update, offer, and event a business has published in the last 18 months. Google is calling the feature Google Posts Reporting and describes it, in its own words, as one of the most requested features it has shipped all year — and for a Dallas–Fort Worth business owner, it finally puts a number behind a habit you’ve been keeping blind for years.",
        },
        {
          kind: 'paragraph',
          text: 'The number that now shows up on each post card in the dashboard combines views from both Google Search and Google Maps into a single count, so a "$10 off your first visit" post and a "closed for the holiday" post finally report back the same way an Instagram post does — you publish it, and within a few days you know whether anyone actually saw it. **There’s no API access to the metric yet, and Google hasn’t said if or when that’s coming, so for now the count only exists inside the dashboard itself, not inside whatever reporting tool your team already checks every week.** The old version of this metric disappeared from Business Profiles in 2023; this is Google building it back from scratch, not restoring the same number.',
        },
        { kind: 'heading', text: 'Why this matters in Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'Almost every DFW business owner we talk to already posts on their Google profile — a seasonal offer, a new hire, a reopening after a renovation — and none of them have ever known if it did anything. **Posts have always been the one part of a Google Business Profile you could fill in correctly and still have no way to tell whether it mattered**, unlike reviews, photos, or the category field, where the effect on visibility is at least somewhat provable over time. That blind spot is exactly why Posts became the first habit a busy owner dropped once the week got tight, even though Google has always treated an active profile as a stronger local signal than a static one.',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'For three and a half years, hitting publish on a Google Post meant never finding out if it worked.',
          src: googlePostsViewCountsPostGetsANumber,
          alt: 'A location pin with a small eye at its center, gazing toward a flat rectangular card where a faint number is quietly forming in the corner.',
        },
        {
          kind: 'paragraph',
          text: 'That matters more in a market like DFW than it would somewhere with less local competition. A home improvement company and a med spa two exits apart on the same highway are both fighting for the same slice of "near me" searches, and until now, neither one had any way to know if a weekly offer post was doing anything besides sitting on the profile page. A number, even an imperfect one still missing from the API, is the first real feedback loop either of them has had on that specific habit — and a feedback loop is usually what turns an occasional post into a weekly one.',
        },
        { kind: 'heading', text: 'What to do this week' },
        {
          kind: 'paragraph',
          text: 'Open Business Profile Manager, go to the Posts tab, and read the view counts on your last five to ten posts before you write anything new. Note which ones cleared the most views: a photo of finished work usually beats a text-only announcement, and a specific offer with a deadline usually beats a generic "check us out." **The view count only tells you something once you’re comparing it against a post you wrote yourself, not against a competitor whose numbers you’ll never see.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Same offer, different photo. Same photo, different headline. One variable, one week, one answer.',
          src: googlePostsViewCountsAbTestComparison,
          alt: 'Two nearly identical rectangular post cards side by side, one subtly brighter with a small checkmark glowing at its corner.',
        },
        {
          kind: 'paragraph',
          text: 'Then publish two posts this week that each test one variable against the other — the same offer with a different photo, or the same photo with a different headline — and check back in five to seven days rather than daily. Google hasn’t said how often the count refreshes, so watching it every morning won’t tell you anything a single weekly glance won’t. Whoever already owns your Google profile inside the business — a manager, an office admin, you — is the right person to run this, not a new hire and not an outside vendor; it takes minutes, and the value is in doing it every week, not doing it once well.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Don’t treat one week of view counts as a verdict. The rollout is still in progress — a screenshot circulated in August showing counts live on one account while everyone else’s dashboard stayed blank, so your history and a competitor’s aren’t necessarily built on the same number of weeks yet. **Don’t chase the view count in isolation from what it’s supposed to lead to, either: a post can rack up views and still generate zero calls, which is why this metric works as a supplement to the Discovery search share inside your profile’s Performance tab, not a replacement for it.**',
        },
        {
          kind: 'paragraph',
          text: 'Skip anyone this week selling a service to "optimize your Google Posts algorithm." There isn’t enough public data yet for anyone to have found a real pattern, let alone packaged one to sell you — a metric this new is exactly the kind of thing that attracts a rushed pitch before anyone has actually tested anything against it.',
        },
        {
          kind: 'quote',
          text: 'A Google Post you can’t measure isn’t marketing — it’s a guess with a publish button attached to it.',
        },
        {
          kind: 'paragraph',
          text: 'None of this requires new software, and it doesn’t require handing your profile over to anyone. It requires opening a dashboard you already have access to, reading ten numbers, and posting on purpose for the next few weeks instead of on impulse. If keeping up with Posts on top of reviews, photos, and everything else running a [restaurant](/industries/restaurants) or a home services business takes is more than your team can track weekly, that’s exactly the kind of detail our [ongoing marketing systems](/systems) are built to catch — the same habit-level gap we go looking for in every [Google Business Profile audit](/blog/outdated-google-profile-dfw) we run. And if you’re not sure whether Posts are your biggest blind spot in local visibility or just the most visible one, the [Diagnostic](/diagnostic) is a week-long, human review built to find out.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'El panel de Perfil de Negocio de Google recuperó, sin aviso previo, una función que las agencias llevaban tres años y medio pidiendo de vuelta: el conteo de vistas en cada Publicación. El 10 de septiembre, Google lo confirmó en su boletín de septiembre para pequeños negocios: el conteo de vistas por publicación se está activando de forma global, y cubre cada actualización, oferta o evento que un negocio haya publicado en los últimos 18 meses. Google le puso nombre — Google Posts Reporting — y lo describe, en sus propias palabras, como una de las funciones más pedidas que ha lanzado en todo el año. Para un negocio en Dallas–Fort Worth, esto por fin le pone un número a un hábito que llevabas años haciendo a ciegas.',
        },
        {
          kind: 'paragraph',
          text: 'El número que ahora aparece en cada tarjeta de publicación del panel combina las vistas de Google Search y de Google Maps en un solo conteo, así que una publicación de "$10 de descuento en tu primera visita" y una de "cerrado por el feriado" por fin reportan igual que una publicación de Instagram: la publicas, y en unos días sabes si alguien realmente la vio. **Todavía no hay acceso a esta métrica por API, y Google no ha dicho si eso va a cambiar, así que por ahora el número solo existe dentro del panel mismo, no dentro de cualquier reporte que tu equipo ya esté revisando cada semana.** La versión anterior de esta métrica desapareció de los Perfiles de Negocio en 2023; esto no es que Google haya "restaurado" el mismo número, es que lo construyó de nuevo.',
        },
        { kind: 'heading', text: 'Por qué importa en Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'Casi todos los dueños de negocio en DFW con los que hablamos ya publican en su ficha de Google — una oferta de temporada, una contratación nueva, una reapertura después de una remodelación — y ninguno ha sabido nunca si eso sirvió de algo. **Las Publicaciones siempre fueron la única parte de un Perfil de Negocio de Google que podías llenar bien y aun así no tener forma de saber si importó**, a diferencia de las reseñas, las fotos o el campo de categoría, donde el efecto sobre la visibilidad al menos se puede probar con el tiempo. Ese punto ciego es justo la razón por la que las Publicaciones eran lo primero que un dueño ocupado dejaba de hacer cuando la semana se complicaba, aunque Google siempre trató un perfil activo como una señal local más fuerte que uno estático.',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'Durante tres años y medio, publicar algo en Google significaba nunca enterarte si había funcionado.',
          src: googlePostsViewCountsPostGetsANumber,
          alt: 'Un marcador de ubicación con un pequeño ojo en el centro, mirando hacia una tarjeta rectangular donde un número tenue se va formando en la esquina.',
        },
        {
          kind: 'paragraph',
          text: 'Eso pesa más en un mercado como DFW que en uno con menos competencia local. Una empresa de remodelación y un med spa a dos salidas de distancia sobre la misma autopista compiten por la misma tajada de búsquedas "cerca de mí", y hasta ahora ninguno de los dos tenía forma de saber si su publicación semanal de oferta hacía algo más que quedarse ahí, quieta, en la ficha. Un número, aunque todavía imperfecto y sin acceso por API, es el primer circuito de retroalimentación real que cualquiera de los dos ha tenido sobre ese hábito específico — y un circuito de retroalimentación suele ser lo que convierte una publicación ocasional en una semanal.',
        },
        { kind: 'heading', text: 'Qué hacer esta semana' },
        {
          kind: 'paragraph',
          text: 'Abre el Administrador de Perfil de Negocio, ve a la pestaña de Publicaciones, y lee el conteo de vistas de tus últimas cinco a diez publicaciones antes de escribir algo nuevo. Anota cuáles tuvieron más vistas: una foto de trabajo terminado casi siempre le gana a un anuncio de solo texto, y una oferta específica con fecha límite casi siempre le gana a un genérico "conócenos". **El conteo de vistas solo te dice algo cuando lo comparas contra una publicación tuya anterior, no contra un competidor cuyos números nunca vas a ver.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Misma oferta, foto distinta. Misma foto, título distinto. Una variable, una semana, una respuesta.',
          src: googlePostsViewCountsAbTestComparison,
          alt: 'Dos tarjetas de publicación casi idénticas una junto a la otra, una ligeramente más brillante con una pequeña marca de verificación en la esquina.',
        },
        {
          kind: 'paragraph',
          text: 'Después, publica esta semana dos publicaciones que pongan a prueba una sola variable entre sí — la misma oferta con una foto distinta, o la misma foto con un título distinto — y revisa el resultado en cinco a siete días, no todos los días. Google no ha dicho cada cuánto se actualiza el conteo, así que revisarlo cada mañana no te va a decir nada que una sola revisión semanal no te diga. Quien ya maneje tu ficha de Google dentro del negocio — un gerente, alguien de administración, tú mismo — es la persona correcta para hacer esto, no una contratación nueva ni un proveedor externo; toma minutos, y el valor está en repetirlo cada semana, no en hacerlo una sola vez muy bien.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'No trates el conteo de una sola semana como un veredicto. El lanzamiento todavía está en proceso — en agosto circuló una captura de pantalla mostrando el conteo activo en una cuenta mientras el resto del panel de todos los demás seguía en blanco, así que tu historial y el de tu competencia no necesariamente tienen la misma cantidad de semanas acumuladas todavía. **Tampoco persigas el número de vistas separado de lo que se supone que debería provocar: una publicación puede acumular muchas vistas y aun así generar cero llamadas, que es justo por qué esta métrica funciona como complemento del porcentaje de búsquedas por Descubrimiento dentro de la pestaña de Rendimiento de tu perfil, no como su reemplazo.**',
        },
        {
          kind: 'paragraph',
          text: 'Evita a cualquiera que esta semana te ofrezca "optimizar el algoritmo de tus Publicaciones de Google". Todavía no existe suficiente información pública para que alguien haya encontrado un patrón real, mucho menos para empaquetarlo y vendértelo — y una métrica tan nueva es justo el tipo de cosa que atrae una oferta apurada antes de que nadie haya probado nada de verdad contra ella.',
        },
        {
          kind: 'quote',
          text: 'Una Publicación de Google que no puedes medir no es marketing — es una corazonada con botón de publicar.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto pide software nuevo, y tampoco pide entregarle tu ficha a nadie. Pide abrir un panel al que ya tienes acceso, leer diez números, y publicar con intención las próximas semanas en lugar de por impulso. Si mantener al día las Publicaciones, encima de las reseñas, las fotos y todo lo demás que exige un [restaurante](/industries/restaurants) o un negocio de servicios en el hogar, es más de lo que tu equipo alcanza a revisar cada semana, es exactamente el tipo de detalle que nuestros [sistemas de marketing continuo](/systems) están hechos para atrapar — el mismo tipo de hábito olvidado que buscamos en cada [auditoría de Perfil de Negocio de Google](/blog/outdated-google-profile-dfw) que hacemos. Y si no sabes si las Publicaciones son tu punto ciego más grande en visibilidad local o solo el más visible, el [Diagnóstico](/diagnostic) es una revisión humana de una semana hecha para averiguarlo.',
        },
      ],
    },
  },
  {
    slug: { en: 'single-platform-dependency-dfw', es: 'dependencia-de-una-plataforma-dfw' },
    title: {
      en: 'Your DFW business runs on one platform — here’s what happens when it locks you out',
      es: 'Tu negocio en DFW depende de una sola plataforma — esto pasa cuando te bloquea el acceso',
    },
    excerpt: {
      en: 'In DFW audits we keep finding the same setup: every customer, every message, every sale routes through one social account nobody at the business fully controls. Here’s the fix, in an afternoon, no agency required.',
      es: 'En las auditorías que hacemos en DFW encontramos el mismo patrón: cada cliente, cada mensaje, cada venta pasa por una sola cuenta que nadie en el negocio controla del todo. Este es el arreglo, en una tarde, sin necesidad de agencia.',
    },
    category: 'web-conversion',
    publishedAt: '2026-09-17',
    readingTime: { en: '5 min read', es: '6 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: singlePlatformDependencyCover,
    coverAlt: {
      en: 'A storefront sign hanging from a single fraying thread above an empty gap, with no other line holding it up.',
      es: 'Un letrero de local colgando de un solo hilo deshilachado sobre un vacío, sin ninguna otra cuerda que lo sostenga.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'One Platform, No Backup: The DFW Lockout Risk | Astratta',
      es: 'Una Plataforma, Sin Respaldo: El Riesgo DFW | Astratta',
    },
    metaDescription: {
      en: 'In DFW audits, businesses running entirely on Facebook Marketplace or Instagram keep losing admin access. The five-step fix — no agency, one afternoon.',
      es: 'En auditorías en DFW vemos negocios que dependen solo de Facebook Marketplace o Instagram y pierden el acceso de administrador. El arreglo, sin agencia.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Ask a home services crew, a used-car lot, or an event-rental business in Dallas–Fort Worth where their customers actually come from, and the answer is almost always the same: Facebook Marketplace, or Instagram, or just "however people find us." In the audits we run across DFW, we keep finding the identical setup underneath that answer — **every message, every booking, every sale routes through one account, and often nobody at the business has full control of it.**',
        },
        { kind: 'heading', text: 'The symptom, in the owner’s own words' },
        {
          kind: 'paragraph',
          text: 'It rarely sounds like a red flag when a business owner describes it. "This is just how it\'s always worked" is the usual line — someone posts when there\'s time, replies come in through the same inbox, and every new customer starts the relationship inside that one app. **The business isn’t running a marketing channel at that point — it’s renting one, and paying for it with every customer relationship it has.** Nothing about the setup feels risky day to day, because nothing has gone wrong yet.',
        },
        { kind: 'heading', text: 'What actually causes it' },
        {
          kind: 'paragraph',
          text: 'The pattern behind that symptom is almost always the same three things stacked on top of each other. The account was often created years ago under a spouse’s, a friend’s, or an employee’s personal login, and nobody has revisited who holds admin rights since. **There’s no independent record of past customers — names and numbers live inside the platform’s message threads, not in a spreadsheet or a CRM the business actually owns.** And there’s no second channel to fall back on: no website, no verified Google listing, nothing that still works if the one account stops.',
        },
        {
          kind: 'quote',
          text: 'A platform account you don’t fully control isn’t a marketing channel — it’s a landlord who can change the locks without calling first.',
        },
        { kind: 'heading', text: '1. Audit who actually has admin access, this week' },
        {
          kind: 'paragraph',
          text: 'Open the settings on every account the business posts from — the Facebook Page, the Instagram profile, the Google listing — and check the list of admins and managers against who’s actually still involved in the business. It’s common to find a former employee, a relative who set it up years ago, or nobody but a personal profile that isn’t the owner’s. **Add the owner as a full admin on each one, remove anyone who’s gone, and write down the login recovery details somewhere the business controls, not somewhere in one person’s head.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Only one key on that ring actually belongs to the business — the rest is what a lockout looks like before it happens.',
          src: singlePlatformDependencyAdminAudit,
          alt: 'A ring of several mismatched keys scattered around a single lock, with only one key correctly aligned to open it.',
        },
        { kind: 'heading', text: '2. Claim a free Google Business Profile as an owned anchor' },
        {
          kind: 'paragraph',
          text: 'A Google Business Profile isn’t rented the way a social account is — it’s tied to the business itself, it’s free to claim and verify, and it keeps showing up in local search even on a day the Instagram account is unreachable. Verification just needs a real address; a home-based business can register it and ask Google not to display it publicly, showing only the service area instead. **This alone gives the business a second place people can find it that doesn’t depend on any single login surviving.**',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'A Google Business Profile doesn’t drift with the tide of someone else’s platform — it’s the one anchor point the business actually owns.',
          src: singlePlatformDependencyLighthouse,
          alt: 'A single lighthouse standing on solid rock with its beam reaching toward several small unanchored boats drifting at sea.',
        },
        { kind: 'heading', text: '3. Capture a name and a phone number on every deal, on or off the platform' },
        {
          kind: 'paragraph',
          text: 'Even a lead that starts inside Marketplace or an Instagram DM should end up somewhere the business owns — a spreadsheet, a notes app, or a free-tier CRM, whichever someone will actually keep updated. The habit is asking for a phone number or email before finalizing any booking or sale, then logging it outside the app within the same day. **A customer relationship that only exists inside someone else’s message thread disappears the moment that thread does.**',
        },
        { kind: 'heading', text: '4. Publish one page the business fully controls' },
        {
          kind: 'paragraph',
          text: 'It doesn’t need to be elaborate — hours, phone number, a short list of services, and a handful of photos, hosted somewhere the business actually owns rather than a platform profile. **The point isn’t to replace social media; it’s to have one link that still works and still ranks even on the day a platform account is unreachable**, and one place to send a customer who asks, "do you have a website?"',
        },
        { kind: 'heading', text: '5. Recheck access and backups every quarter' },
        {
          kind: 'paragraph',
          text: 'Set a recurring fifteen-minute check, four times a year: who currently has admin rights on each account, whether the contact list is up to date, and whether the Google listing still shows accurate hours and photos. **This is the step that actually prevents the lockout instead of just recovering from one — most businesses only find out their access was never secure after it’s already gone.**',
        },
        { kind: 'heading', text: 'How to measure it' },
        {
          kind: 'paragraph',
          text: 'Track the share of new customer contacts that end up saved somewhere the business owns — a spreadsheet, a CRM — versus contacts that exist only inside a platform’s message threads. That ratio is the real number; **a business capturing under half its leads independently is still one lockout away from losing the rest of its pipeline overnight.** Review it alongside the quarterly access check, not as a one-time project.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t wait to find out whether the recovery process works until the account is actually locked — test admin access before there’s a crisis, not during one. **Don’t build an elaborate booking system or e-commerce flow on top of an account the business doesn’t fully control; that’s building on rented land before the deed is settled.** And don’t assume word-of-mouth referrals will carry the business if the primary channel goes dark — referrals slow to a trickle fast once there’s no active account feeding new people into the pipeline in the first place.',
        },
        {
          kind: 'paragraph',
          text: 'None of this requires hiring anyone. An afternoon spent auditing account access and claiming a free Google Business Profile covers most of it. For a faster first read on where the business’s actual gaps are, the free four-minute [Growth Score](/growth-score) is a reasonable place to start, and the [ongoing marketing systems](/systems) we build are designed around exactly this kind of owned, durable lead capture. If it’s unclear how much of the pipeline is actually at risk, the [Diagnostic](/diagnostic) is seven days with a real person mapping it end to end, not a guess.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Pregúntale a un negocio de servicios para el hogar, un lote de autos usados o una empresa de renta de inflables en Dallas–Fort Worth de dónde vienen realmente sus clientes, y la respuesta casi siempre es la misma: Facebook Marketplace, Instagram, o simplemente "así es como nos encuentran". En las auditorías que hacemos en DFW, encontramos una y otra vez el mismo patrón detrás de esa respuesta — **cada mensaje, cada reserva, cada venta pasa por una sola cuenta, y muchas veces nadie en el negocio tiene el control completo de esa cuenta.**',
        },
        { kind: 'heading', text: 'El síntoma, en palabras del dueño' },
        {
          kind: 'paragraph',
          text: 'Casi nunca suena como una alarma cuando un dueño de negocio lo describe. "Así ha funcionado siempre" es la frase típica — alguien publica cuando hay tiempo, las respuestas llegan a la misma bandeja de entrada, y cada cliente nuevo empieza la relación dentro de esa única app. **En ese punto el negocio no está manejando un canal de marketing — lo está rentando, y lo está pagando con cada relación de cliente que tiene.** Nada del montaje se siente riesgoso en el día a día, porque todavía no ha pasado nada malo.',
        },
        { kind: 'heading', text: 'Qué lo causa de verdad' },
        {
          kind: 'paragraph',
          text: 'El patrón detrás de ese síntoma casi siempre son las mismas tres cosas apiladas una sobre otra. La cuenta muchas veces se creó hace años bajo el login personal de una pareja, un amigo o un empleado, y nadie ha revisado desde entonces quién tiene los permisos de administrador. **No hay un registro independiente de los clientes anteriores — los nombres y teléfonos viven dentro de los hilos de mensajes de la plataforma, no en una hoja de cálculo o un CRM que el negocio realmente posea.** Y no hay un segundo canal de respaldo: ni sitio web, ni ficha de Google verificada, nada que siga funcionando si esa única cuenta se detiene.',
        },
        {
          kind: 'quote',
          text: 'Una cuenta de plataforma que no controlas por completo no es un canal de marketing — es un arrendador que puede cambiar las cerraduras sin avisarte primero.',
        },
        { kind: 'heading', text: '1. Audita quién tiene acceso de administrador, esta misma semana' },
        {
          kind: 'paragraph',
          text: 'Abre la configuración de cada cuenta desde la que publica el negocio — la Página de Facebook, el perfil de Instagram, la ficha de Google — y revisa la lista de administradores contra quién realmente sigue involucrado en el negocio. Es común encontrar a un ex-empleado, a un familiar que la configuró hace años, o a nadie más que un perfil personal que no es el del dueño. **Agrega al dueño como administrador completo en cada una, elimina a quien ya no está, y anota los datos de recuperación de acceso en algún lugar que el negocio controle, no solo en la cabeza de una persona.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Solo una llave de ese llavero le pertenece de verdad al negocio — el resto es cómo se ve un bloqueo antes de que ocurra.',
          src: singlePlatformDependencyAdminAudit,
          alt: 'Un llavero con varias llaves distintas dispersas alrededor de una sola cerradura, con solo una llave alineada correctamente para abrirla.',
        },
        { kind: 'heading', text: '2. Reclama una ficha de Google Business Profile gratuita como ancla propia' },
        {
          kind: 'paragraph',
          text: 'Un Perfil de Negocio de Google no se renta como una cuenta social — está ligado al negocio mismo, es gratis reclamarlo y verificarlo, y sigue apareciendo en las búsquedas locales incluso el día que la cuenta de Instagram no responde. La verificación solo necesita una dirección real; un negocio que opera desde casa puede registrarla y pedirle a Google que no la muestre públicamente, mostrando solo el área de servicio. **Esto solo ya le da al negocio un segundo lugar donde la gente puede encontrarlo, que no depende de que un solo login sobreviva.**',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'Un Perfil de Negocio de Google no flota con la marea de la plataforma de otro — es el único punto de anclaje que el negocio realmente posee.',
          src: singlePlatformDependencyLighthouse,
          alt: 'Un faro solitario sobre roca firme con su haz de luz alcanzando varios botes pequeños sin ancla que flotan en el mar.',
        },
        { kind: 'heading', text: '3. Captura un nombre y un teléfono en cada trato, dentro o fuera de la plataforma' },
        {
          kind: 'paragraph',
          text: 'Incluso un lead que empieza dentro de Marketplace o un DM de Instagram debería terminar en algún lugar que el negocio posea — una hoja de cálculo, una app de notas, o un CRM gratuito, lo que sea que alguien realmente vaya a mantener actualizado. El hábito es pedir un teléfono o correo antes de cerrar cualquier reserva o venta, y registrarlo fuera de la app el mismo día. **Una relación con un cliente que solo existe dentro del hilo de mensajes de otra empresa desaparece en el momento en que ese hilo desaparece.**',
        },
        { kind: 'heading', text: '4. Publica una página que el negocio controle por completo' },
        {
          kind: 'paragraph',
          text: 'No tiene que ser elaborada — horarios, teléfono, una lista corta de servicios y algunas fotos, alojada en algún lugar que el negocio realmente posea y no en un perfil de plataforma. **El punto no es reemplazar las redes sociales; es tener un enlace que siga funcionando y siga apareciendo en búsquedas incluso el día que una cuenta de plataforma no responda**, y un lugar al que mandar al cliente que pregunta: "¿tienen página web?"',
        },
        { kind: 'heading', text: '5. Revisa accesos y respaldos cada trimestre' },
        {
          kind: 'paragraph',
          text: 'Programa una revisión recurrente de quince minutos, cuatro veces al año: quién tiene permisos de administrador en cada cuenta ahora mismo, si la lista de contactos está actualizada, y si la ficha de Google todavía muestra horarios y fotos correctos. **Este es el paso que de verdad previene el bloqueo en lugar de solo recuperarse de uno — la mayoría de los negocios descubren que su acceso nunca estuvo asegurado solo después de haberlo perdido.**',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Rastrea qué porcentaje de los contactos de clientes nuevos termina guardado en algún lugar que el negocio posea — una hoja de cálculo, un CRM — contra los que solo existen dentro de los hilos de mensajes de una plataforma. Esa proporción es el número que importa; **un negocio que captura menos de la mitad de sus leads de forma independiente sigue a un bloqueo de distancia de perder el resto de su flujo de clientes de la noche a la mañana.** Revísalo junto con la auditoría trimestral de accesos, no como un proyecto de una sola vez.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No esperes a descubrir si el proceso de recuperación funciona hasta que la cuenta ya esté bloqueada — prueba el acceso de administrador antes de que haya una crisis, no durante una. **No construyas un sistema de reservas o e-commerce elaborado sobre una cuenta que el negocio no controla por completo; eso es construir sobre terreno rentado antes de resolver la escritura.** Y no asumas que el boca a boca va a sostener el negocio si el canal principal se apaga — los referidos se reducen rápido en cuanto ya no hay una cuenta activa metiendo gente nueva al flujo desde el principio.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto requiere contratar a nadie. Una tarde revisando accesos y reclamando un Perfil de Negocio de Google gratuito cubre casi todo. Para una primera revisión más rápida de dónde están las fugas reales del negocio, el [Growth Score](/growth-score) gratis de cuatro minutos es un buen punto de partida, y los [sistemas de marketing continuo](/systems) que construimos están pensados justo para este tipo de captura de leads propia y duradera. Si no queda claro cuánto del flujo de clientes está realmente en riesgo, el [Diagnóstico](/diagnostic) son siete días con una persona real mapeándolo de principio a fin, no una adivinanza.',
        },
      ],
    },
  },
  {
    slug: { en: 'meta-creator-hub-dallas', es: 'centro-creadores-meta-dallas' },
    title: {
      en: "Meta's new Creator Hub lets DFW businesses turn real customer content into paid ads",
      es: 'El nuevo Creator Hub de Meta deja a los negocios de DFW convertir contenido real de clientes en anuncios',
    },
    excerpt: {
      en: 'Meta just launched a Creator Marketing Hub that turns an already-approved organic post into a paid ad with one click. Here’s what a Dallas–Fort Worth business should do with it this week — and what to skip.',
      es: 'Meta lanzó un Creator Marketing Hub que convierte una publicación orgánica ya aprobada en anuncio pagado con un clic. Esto es lo que un negocio de Dallas–Fort Worth debería hacer esta semana — y qué ignorar.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-09-22',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-secondary/20 to-primary/20',
    coverVariant: 'insight',
    coverImage: metaCreatorHubCover,
    coverAlt: {
      en: 'A single lantern glowing inside a small storefront window at night, its light gathered and redirected outward through a megaphone horn to reach far down an otherwise dim street.',
      es: 'Una lámpara encendida dentro del escaparate de un pequeño local por la noche, con su luz recogida y redirigida hacia afuera a través de un megáfono que alcanza una calle oscura a lo lejos.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: "Meta's Creator Hub: DFW Turns UGC Into Ads | Astratta",
      es: 'Creator Hub de Meta: Negocios DFW Ganan con UGC | Astratta',
    },
    metaDescription: {
      en: "Meta's new Creator Marketing Hub turns approved organic posts into paid ads with one click. What Dallas–Fort Worth businesses should do with it this week.",
      es: 'El nuevo Creator Hub de Meta convierte publicaciones orgánicas aprobadas en anuncios con un clic. Qué debe hacer tu negocio de Dallas–Fort Worth esta semana.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Meta just closed the gap between the content a Dallas–Fort Worth business already has sitting in its tagged posts and DMs, and the paid reach it never turns into. At IAB’s first Global Creator Week on September 16, Meta rolled out its new Creator Marketing Hub globally, folding the Creator Marketplace and the Partnership Ads Hub into a single workspace. The headline features are discovery filters that surface creators already organically featuring products like yours, content-level permissions with expiration dates instead of open-ended usage rights, and one-click ad creation that turns an already-approved organic post directly into a paid ad.',
        },
        {
          kind: 'paragraph',
          text: 'Before this, turning a customer’s glowing TikTok or a food blogger’s organic review into a real ad meant finding that person, negotiating usage rights over DM or email, and often rebuilding the post from scratch inside Ads Manager. Most small businesses skipped the step entirely and let genuinely good, free content disappear after its organic run. **The friction was never the creative — it was the legal and workflow gap between a post that already worked and a budget that could have pushed it further**, and that’s the specific gap this update closes.',
        },
        { kind: 'heading', text: 'Why it matters for home improvement, restaurant and med spa businesses in DFW' },
        {
          kind: 'paragraph',
          text: 'DFW produces this kind of content constantly without anyone planning for it. A remodeling client posts a before-and-after reel unprompted, a taco truck goes semi-viral off a college student’s phone, a med spa patient reshares her own results. Perreando Hotdog is the clearest local proof this works at scale: 292,000 organic views in 90 days, built entirely on real customer content and $0 in ad spend. Most DFW owners running a [restaurant](/industries/restaurants) or a [home improvement](/industries/home-improvement) business have some version of that content sitting untouched right now — **what they’re missing isn’t the content, it’s a legal and technical bridge to put money behind the piece that already proved itself.**',
        },
        {
          kind: 'image',
          variant: 'proof',
          caption: 'The best paid partner is the creator who already chose to post about your business for free.',
          src: metaCreatorHubDiscoveryFilter,
          alt: 'A magnifying glass hovering over a dense grid of identical grey silhouetted figures, with only a few glowing warm orange because they already hold a small matching object.',
        },
        { kind: 'heading', text: '1. Audit what you already have before you ask for anything new' },
        {
          kind: 'paragraph',
          text: 'Before opening the Hub, pull together what already exists: a Google review with a photo attached, an unprompted TikTok, a Facebook comment thread with a real before-and-after. **This is the raw material the update was built to activate, not something that needs to be produced from a blank page**, and most businesses have more of it than they remember collecting.',
        },
        { kind: 'heading', text: '2. Get explicit, time-boxed permission — not an indefinite handshake' },
        {
          kind: 'paragraph',
          text: 'The content-level permissions with expiration dates matter more than the phrase suggests. For years the only options were skipping the ask entirely, which is a real legal risk, or asking for open-ended rights forever, which makes a happy customer or a small creator understandably hesitant to say yes. **A permission that expires in 60 or 90 days is an easier yes to get, and it’s still long enough to run a genuine paid test** — use that window instead of over-asking on the first message.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'A permission with an end date is an easier yes than a forever one — and long enough to prove the ad works.',
          src: metaCreatorHubTimeBoxedPermission,
          alt: 'A handshake rendered in warm outline, sealed at the wrist by a small hourglass instead of a knot or lock, with fine sand settled in the lower bulb.',
        },
        { kind: 'heading', text: '3. Use the discovery filters to find who’s already talking about you' },
        {
          kind: 'paragraph',
          text: 'The Hub’s discovery filters are built to surface creators already organically featuring products in a given category, which means a DFW business can search for people already posting about its industry and neighborhood instead of cold-pitching strangers with a media kit. **Someone who mentioned the business without being asked is a far stronger paid partner than someone who’s never heard of it**, and that list is worth checking before any new outreach goes out.',
        },
        { kind: 'heading', text: '4. Turn the post that already worked into the ad — don’t shoot a new one' },
        {
          kind: 'paragraph',
          text: 'One-click ad creation exists specifically so a business doesn’t have to produce new footage to run a campaign; it converts an already-approved organic post straight into an ad. Pick the post with the strongest organic response first, not the most recent one — **an ad built from something that already proved itself with real customers outperforms a script written cold for the ad platform far more often than instinct, or most agencies, tend to admit.**',
        },
        {
          kind: 'quote',
          text: 'Someone who mentioned the business without being asked is a far stronger paid partner than someone who’s never heard of it.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Ignore anyone pitching a full creator-strategy retainer this week — this is a workflow change inside a platform DFW businesses already run ads on, not a new line item. Ignore follower count when deciding who to feature; the Hub’s filters surface relevance to the category, not raw reach, and a local creator with three thousand real followers who already talks about home improvement in Frisco beats a stranger with three hundred thousand who’s never mentioned the industry. **Resist locking every piece of content behind a twelve-month permission just because the option exists — a shorter, easier yes produces more usable content than one long negotiation that never closes.**',
        },
        {
          kind: 'paragraph',
          text: 'None of this replaces getting the fundamentals right first — a site that converts once paid traffic actually lands on it, a Google profile the AI and the buyer can both trust. But for a business that already has real proof sitting untouched in its own tagged posts, this is the first time turning it into paid reach doesn’t start with rebuilding it from scratch. The [Diagnostic](/diagnostic) — seven days, a real person mapping exactly what’s already working before a single new dollar goes into ads — is the place to start if it’s unclear how much proof is already sitting there unused, and the [ongoing marketing systems](/systems) we build are designed to keep using it after that first campaign ends.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Meta acaba de cerrar la brecha entre el contenido que un negocio de Dallas–Fort Worth ya tiene guardado en publicaciones etiquetadas y mensajes directos, y el alcance pagado que nunca llega a usar. El 16 de septiembre, en la primera Semana Global del Creador organizada por IAB, Meta lanzó a nivel mundial su nuevo Creator Marketing Hub, que junta el Creator Marketplace y el Partnership Ads Hub en un solo espacio de trabajo. Las funciones centrales son filtros de descubrimiento que muestran creadores que ya presentan productos como los tuyos de forma orgánica, permisos de contenido con fecha de vencimiento en lugar de derechos de uso indefinidos, y creación de anuncios en un solo clic que convierte una publicación orgánica ya aprobada directamente en anuncio pagado.',
        },
        {
          kind: 'paragraph',
          text: 'Antes de esto, convertir el video espontáneo de un cliente satisfecho o la reseña orgánica de un food blogger en un anuncio real significaba encontrar a esa persona, negociar los derechos de uso por mensaje directo o correo, y muchas veces reconstruir la publicación desde cero dentro de Ads Manager. La mayoría de los negocios pequeños se saltaban el paso por completo y dejaban que contenido genuinamente bueno y gratuito desapareciera después de su etapa orgánica. **La fricción nunca fue la parte creativa — era el vacío legal y operativo entre una publicación que ya funcionó y un presupuesto que pudo haberla empujado más lejos**, y ese es justo el vacío que cierra esta actualización.',
        },
        { kind: 'heading', text: 'Por qué importa para negocios de remodelación, restaurantes y med spas en DFW' },
        {
          kind: 'paragraph',
          text: 'DFW produce este tipo de contenido todo el tiempo sin que nadie lo planee. Un cliente de remodelación publica un video de antes y después sin que se lo pidan, un food truck se vuelve semi-viral por el celular de un estudiante universitario, una paciente de med spa comparte ella misma sus resultados. Perreando Hotdog es la prueba local más clara de que esto funciona a escala: 292 mil vistas orgánicas en 90 días, construidas enteramente con contenido real de clientes y $0 en anuncios. La mayoría de los dueños de [restaurantes](/industries/restaurants) o negocios de [remodelación](/industries/home-improvement) en DFW ya tienen alguna versión de ese contenido guardada sin usar — **lo que les falta no es el contenido, es un puente legal y técnico para poner dinero detrás de la pieza que ya demostró que funciona.**',
        },
        {
          kind: 'image',
          variant: 'proof',
          caption: 'El mejor socio pagado es el creador que ya eligió hablar de tu negocio gratis.',
          src: metaCreatorHubDiscoveryFilter,
          alt: 'Una lupa flotando sobre una cuadrícula densa de figuras grises idénticas, con solo unas pocas brillando en naranja porque ya sostienen un pequeño objeto que coincide.',
        },
        { kind: 'heading', text: '1. Revisa lo que ya tienes antes de pedir algo nuevo' },
        {
          kind: 'paragraph',
          text: 'Antes de abrir el Hub, junta lo que ya existe: una reseña de Google con una foto adjunta, un TikTok espontáneo, un hilo de comentarios en Facebook con un antes y después real. **Esta es la materia prima que la actualización fue diseñada para activar, no algo que hay que producir desde cero**, y la mayoría de los negocios tiene más de esto de lo que recuerda haber guardado.',
        },
        { kind: 'heading', text: '2. Consigue permiso explícito y con fecha límite — no un acuerdo indefinido' },
        {
          kind: 'paragraph',
          text: 'Los permisos de contenido con fecha de vencimiento importan más de lo que suena. Durante años las únicas opciones eran saltarse el permiso por completo, lo cual es un riesgo legal real, o pedir derechos abiertos para siempre, lo cual entendiblemente hace que un cliente contento o un creador pequeño duden en decir que sí. **Un permiso que vence en 60 o 90 días es un sí mucho más fácil de conseguir, y sigue siendo suficiente tiempo para correr una prueba pagada real** — usa esa ventana en lugar de pedir de más desde el primer mensaje.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Un permiso con fecha de vencimiento es un sí más fácil que uno para siempre — y alcanza para probar que el anuncio funciona.',
          src: metaCreatorHubTimeBoxedPermission,
          alt: 'Un apretón de manos en contorno cálido, sellado en la muñeca por un pequeño reloj de arena en lugar de un nudo o un candado, con arena fina asentada en la parte inferior.',
        },
        { kind: 'heading', text: '3. Usa los filtros de descubrimiento para encontrar a quién ya habla de ti' },
        {
          kind: 'paragraph',
          text: 'Los filtros de descubrimiento del Hub están hechos para mostrar creadores que ya presentan productos de una categoría de forma orgánica, lo que significa que un negocio en DFW puede buscar a personas que ya publican sobre su industria y su zona en lugar de escribirle en frío a desconocidos con un media kit. **Alguien que mencionó tu negocio sin que se lo pidieras es un socio pagado mucho más fuerte que alguien que nunca ha oído de él**, y esa lista vale la pena revisarla antes de cualquier acercamiento nuevo.',
        },
        { kind: 'heading', text: '4. Convierte en anuncio la publicación que ya funcionó — no grabes una nueva' },
        {
          kind: 'paragraph',
          text: 'La creación de anuncios en un solo clic existe justamente para que un negocio no tenga que producir contenido nuevo para correr una campaña; convierte una publicación orgánica ya aprobada directamente en anuncio. Elige primero la publicación con la respuesta orgánica más fuerte, no la más reciente — **un anuncio construido sobre algo que ya demostró funcionar con clientes reales gana casi siempre contra un guion escrito en frío para la plataforma de anuncios, más de lo que el instinto, o muchas agencias, suelen admitir.**',
        },
        {
          kind: 'quote',
          text: 'Alguien que mencionó tu negocio sin que se lo pidieras es un socio pagado mucho más fuerte que alguien que nunca ha oído de él.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'Ignora a quien te ofrezca un retainer completo de "estrategia de creadores" esta semana — esto es un cambio de flujo de trabajo dentro de una plataforma en la que tu negocio ya corre anuncios, no una línea nueva de gasto. Ignora el número de seguidores al elegir a quién destacar; los filtros del Hub muestran relevancia con la categoría, no alcance bruto, y un creador local con tres mil seguidores reales que ya habla de remodelación en Frisco vale más que un desconocido con trescientos mil que nunca ha mencionado la industria. **Evita encerrar cada pieza de contenido en un permiso de doce meses solo porque la opción existe — un sí más corto y más fácil produce más contenido usable que una negociación larga que nunca cierra.**',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto reemplaza tener primero los fundamentos resueltos — un sitio que convierta una vez que el tráfico pagado llegue, un perfil de Google en el que confíen tanto la IA como el comprador. Pero para un negocio que ya tiene prueba real guardada sin usar en sus propias publicaciones etiquetadas, esta es la primera vez que convertirla en alcance pagado no empieza por reconstruirla desde cero. El [Diagnóstico](/diagnostic) — siete días, una persona real mapeando exactamente qué ya está funcionando antes de meter un solo dólar nuevo en anuncios — es el punto de partida si no queda claro cuánta prueba ya tienes guardada sin usar, y los [sistemas de marketing continuo](/systems) que construimos están pensados para seguir usándola después de que termine esa primera campaña.',
        },
      ],
    },
  },
  {
    slug: { en: 'after-hours-booking-dfw', es: 'reservas-fuera-de-horario-dfw' },
    title: {
      en: 'Your Dallas home service business keeps losing the after-hours booking',
      es: 'Tu negocio de servicios para el hogar en Dallas sigue perdiendo la reserva fuera de horario',
    },
    excerpt: {
      en: 'The lead who was ready to book at nine on a Tuesday night usually isn’t gone — they just found a business whose site could book them without a phone call. Here’s the five-step, no-agency fix for the jobs simple enough to book themselves.',
      es: 'El lead que estaba listo para reservar un martes a las nueve de la noche casi nunca se fue — solo encontró un negocio cuyo sitio pudo reservarlo sin una llamada. Este es el arreglo de cinco pasos sin agencia para los trabajos lo bastante simples como para reservarse solos.',
    },
    category: 'web-conversion',
    publishedAt: '2026-09-24',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: afterHoursBookingCover,
    coverAlt: {
      en: 'A single calendar time slot glowing through the night beside a dark, silent phone.',
      es: 'Un solo horario de calendario brillando en la noche junto a un teléfono oscuro y silencioso.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Stop Losing After-Hours Bookings in Dallas | Astratta',
      es: 'Deja de Perder Reservas Fuera de Horario Dallas | Astratta',
    },
    metaDescription: {
      en: 'Dallas–Fort Worth home service businesses lose bookings made outside business hours. Here’s the five-step, no-agency fix — and the exact metric to track it.',
      es: 'Tu negocio de servicios para el hogar en Dallas pierde reservas fuera de horario. El arreglo de cinco pasos sin agencia — y la métrica exacta para medirlo.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: '"I don’t pick up calls after six, and by the time I call these people back in the morning, they’ve already found somebody else." We hear a version of that sentence in almost every discovery call with a Dallas–Fort Worth home service business — a contractor, a landscaper, a cleaning crew. It’s rarely because the lead lost interest. It’s because the only way to book anything on the site was to talk to a person first, and the person wasn’t available when the customer was ready. In a market with this many home service businesses competing for the same searches, the first one to reply usually wins the job — and increasingly, replying fast doesn’t mean answering the phone.',
        },
        {
          kind: 'paragraph',
          text: 'The jobs that get lost this way are almost always the simple ones. A gutter cleaning, a routine maintenance visit, a thirty-minute estimate slot — services with one price range and a scope the business already knows by heart. **None of that needs a human to negotiate, yet the booking still routes through a phone call anyway, because the website was built to answer questions, not to take a reservation.** A visitor ready to commit at nine on a Tuesday night hits a contact form or a phone number, gets a reply the next business day, and by then they’ve already called the next name on their search results.',
        },
        { kind: 'heading', text: '1. Sort your last 20 jobs into standard and custom' },
        {
          kind: 'paragraph',
          text: 'Pull the job list from the last month or two and mark each one. A standard job has a fixed scope and a price range you could quote over the phone in under a minute without seeing the property — a gutter cleaning, an HVAC tune-up, a fence estimate visit. **If the price barely changes from one job to the next, it doesn’t need a human to book it — it needs a calendar.** Anything that depends on square footage, damage, or a custom design stays out of this list.',
        },
        { kind: 'heading', text: '2. Pick one scheduling tool that takes a deposit' },
        {
          kind: 'paragraph',
          text: 'Square Appointments, Acuity, and Housecall Pro’s Book Online module all do the same core job: they show a customer real open slots and collect a small deposit — $25 to $50 is common — to hold one. **The deposit matters more than which tool you pick: it filters out the people who’d have wasted the slot anyway, and it turns a maybe into a commitment the customer already made before you ever spoke to them.** Any of these connects to a Google or Outlook calendar in under an hour.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'If the price barely changes from job to job, it doesn’t need a person to book it — it needs a calendar.',
          src: afterHoursBookingSortingStandardCustom,
          alt: 'A doorway splitting into two paths, one leading to a calendar icon and the other to a hand studying a blueprint with a magnifying glass.',
        },
        { kind: 'heading', text: '3. Put the booking widget on the page for that specific service' },
        {
          kind: 'paragraph',
          text: 'A visitor who lands on your gutter-cleaning page should see open times right there, not a link to a general contact form that dumps them into the same inbox as every custom quote request. Embed the widget directly on each standard-service page, and keep the phone number visible for the customer who still wants to call — just stop making the call the only door in. Most of these bookings happen on a phone at night, so test the flow on your own phone before publishing it — **a widget that needs pinching and zooming to find an open slot defeats the point.**',
        },
        { kind: 'heading', text: '4. Keep variable-scope work behind a separate quote form' },
        {
          kind: 'paragraph',
          text: 'Everything that needs eyes on the property — a full remodel, storm damage, anything you’d price differently for every customer — stays behind its own quote request, not the booking calendar. **Self-serve booking only works for the jobs you’d quote the same way every time; forcing a custom job through it either underprices the work or frustrates the customer with a form that can’t ask the right questions.**',
        },
        { kind: 'heading', text: '5. Turn on a confirmation and reminder text' },
        {
          kind: 'paragraph',
          text: 'Most scheduling tools include this for free — a text the moment someone books, and another the day before. It’s the one step that isn’t about capturing the after-hours lead, it’s about keeping the slot you already won. A booked, unconfirmed appointment made at midnight is still just a maybe until the customer sees it in writing twice.',
        },
        {
          kind: 'quote',
          text: 'A booking made at nine on a Tuesday night isn’t a lead anymore — it’s an appointment, and it only stays one if nothing between the click and the visit still needs a human to hold it there.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'A deposit turns a maybe into a commitment the customer already made before you ever spoke.',
          src: afterHoursBookingDepositLocksSlot,
          alt: 'A small coin sliding into a glowing calendar square while a faint, unlocked square fades beside it.',
        },
        { kind: 'heading', text: 'How you measure it' },
        {
          kind: 'paragraph',
          text: 'Open your scheduling tool’s own reporting, not your website analytics. **The number that proves this is working is the share of bookings created outside your posted business hours — nights, weekends, the exact windows a phone call could never catch.** Most tools show this by default under bookings or activity; if yours doesn’t, filter by timestamp against your listed hours once a month. Watch that share climb over the following weeks, and cross-check it against your no-show rate, which should drop once deposits are in place.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t put the booking widget on every service, including the ones you can’t price sight unseen — a bad guess costs more than a lost call would have. Don’t skip the deposit to make booking feel more casual; a free hold has a far higher no-show rate than a paid one, and that gap is the whole point of this fix. Don’t launch this across every service at once — pick the two or three you’re most confident quoting blind, run them for a month, and expand once you’ve seen real bookings come through outside business hours. And don’t take the phone number down: some customers will always prefer to call, and forcing everyone into a widget just moves the friction instead of removing it.',
        },
        {
          kind: 'paragraph',
          text: 'None of this needs a developer or a new website. It’s an afternoon with a scheduling tool you can cancel if it doesn’t work, connected to a calendar you already have. If missed calls are the bigger issue behind this — the phone rings and nobody answers it, standard job or not — [the fix for that runs alongside this one](/blog/missed-calls-lost-jobs-dfw). And if you’re not sure how much of your [home improvement](/industries/home-improvement) business is bleeding out through gaps like this one, the [Diagnostic](/diagnostic) is a week-long, human review built to find the rest before you spend another dollar on ads.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: '"No contesto llamadas después de las seis, y para cuando les devuelvo la llamada en la mañana, ya encontraron a alguien más." Escuchamos una versión de esa frase en casi cada llamada de diagnóstico con negocios de servicios para el hogar en Dallas–Fort Worth — un contratista, un jardinero, un equipo de limpieza. Casi nunca es porque el lead perdió el interés. Es porque la única forma de reservar algo en el sitio era hablar primero con una persona, y esa persona no estaba disponible cuando el cliente sí lo estaba. En un mercado con tantos negocios de servicios para el hogar compitiendo por las mismas búsquedas, el primero en responder suele quedarse con el trabajo — y cada vez más, responder rápido no significa contestar el teléfono.',
        },
        {
          kind: 'paragraph',
          text: 'Los trabajos que se pierden así casi siempre son los sencillos. Una limpieza de canaletas, una visita de mantenimiento rutinario, una cita de treinta minutos para cotizar — servicios con un rango de precio fijo y un alcance que el negocio ya se sabe de memoria. **Nada de eso necesita que una persona negocie nada, y aun así la reserva sigue pasando por una llamada, porque el sitio se construyó para responder preguntas, no para tomar una reservación.** Un visitante listo para comprometerse un martes a las nueve de la noche se topa con un formulario de contacto o un número de teléfono, recibe respuesta al siguiente día hábil, y para entonces ya llamó al siguiente nombre en sus resultados de búsqueda.',
        },
        { kind: 'heading', text: '1. Separa tus últimos 20 trabajos entre estándar y personalizado' },
        {
          kind: 'paragraph',
          text: 'Saca la lista de trabajos del último mes o dos y márcalos. Un trabajo estándar tiene un alcance fijo y un rango de precio que podrías cotizar por teléfono en menos de un minuto sin ver la propiedad — una limpieza de canaletas, un mantenimiento de aire acondicionado, una visita de estimado para cerca. **Si el precio casi no cambia de un trabajo a otro, no necesita a una persona para reservarse — necesita un calendario.** Todo lo que dependa de metros cuadrados, daños o un diseño a medida se queda fuera de esta lista.',
        },
        { kind: 'heading', text: '2. Elige una sola herramienta de agenda que cobre depósito' },
        {
          kind: 'paragraph',
          text: 'Square Appointments, Acuity y el módulo Book Online de Housecall Pro hacen lo mismo en el fondo: le muestran al cliente horarios reales disponibles y cobran un depósito pequeño — entre $25 y $50 es común — para apartar el espacio. **El depósito importa más que la herramienta que elijas: filtra a quien de todos modos iba a desperdiciar el espacio, y convierte un tal vez en un compromiso que el cliente ya hizo antes de que ustedes hablaran.** Cualquiera de estas se conecta a un calendario de Google u Outlook en menos de una hora.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Si el precio casi no cambia de un trabajo a otro, no necesita a una persona para reservarse — necesita un calendario.',
          src: afterHoursBookingSortingStandardCustom,
          alt: 'Una puerta que se divide en dos caminos, uno hacia un ícono de calendario y otro hacia una mano revisando un plano con lupa.',
        },
        { kind: 'heading', text: '3. Pon el widget de reserva en la página de ese servicio específico' },
        {
          kind: 'paragraph',
          text: 'Un visitante que llega a tu página de limpieza de canaletas debería ver horarios disponibles ahí mismo, no un enlace a un formulario general de contacto que lo mezcla con cada solicitud de cotización personalizada. Incrusta el widget directamente en cada página de servicio estándar, y deja el teléfono visible para el cliente que todavía prefiere llamar — solo deja de hacer de la llamada la única puerta. La mayoría de estas reservas ocurren desde un teléfono en la noche, así que prueba el flujo en el tuyo antes de publicarlo — **un widget que obliga a hacer zoom para encontrar un horario libre pierde todo el sentido.**',
        },
        { kind: 'heading', text: '4. Deja el trabajo de alcance variable detrás de un formulario de cotización aparte' },
        {
          kind: 'paragraph',
          text: 'Todo lo que necesite ojos sobre la propiedad — una remodelación completa, daño por tormenta, cualquier cosa que cotizarías distinto con cada cliente — se queda detrás de su propia solicitud de cotización, no del calendario de reservas. **La reserva sin intervención humana solo funciona para los trabajos que cotizarías igual siempre; forzar un trabajo personalizado por ahí o subvalúa el trabajo o frustra al cliente con un formulario que no puede hacer las preguntas correctas.**',
        },
        { kind: 'heading', text: '5. Activa un mensaje de confirmación y de recordatorio' },
        {
          kind: 'paragraph',
          text: 'La mayoría de las herramientas de agenda incluyen esto gratis — un mensaje en el momento en que alguien reserva, y otro el día antes. Es el único paso que no se trata de capturar el lead fuera de horario, sino de conservar el espacio que ya ganaste. Una cita reservada sin confirmar a medianoche sigue siendo solo un tal vez hasta que el cliente la ve por escrito dos veces.',
        },
        {
          kind: 'quote',
          text: 'Una reserva hecha un martes a las nueve de la noche ya no es un lead — es una cita, y solo sigue siéndolo si nada entre el clic y la visita todavía necesita a una persona para sostenerla ahí.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Un depósito convierte un tal vez en un compromiso que el cliente ya hizo antes de que hablaran.',
          src: afterHoursBookingDepositLocksSlot,
          alt: 'Una pequeña moneda deslizándose hacia un cuadro de calendario iluminado, mientras un cuadro tenue y sin asegurar se desvanece al lado.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Abre el reporte propio de tu herramienta de agenda, no el análisis de tu sitio web. **El número que prueba que esto está funcionando es el porcentaje de reservas hechas fuera de tu horario publicado — noches, fines de semana, exactamente las ventanas que una llamada nunca iba a capturar.** La mayoría de las herramientas muestra esto por defecto en reservas o actividad; si la tuya no, filtra por marca de tiempo contra tu horario listado una vez al mes. Observa cómo sube ese porcentaje en las semanas siguientes, y crúzalo con tu tasa de inasistencia, que debería bajar en cuanto los depósitos estén activos.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No pongas el widget de reserva en cada servicio, incluyendo los que no puedes cotizar sin ver — una mala adivinanza cuesta más que una llamada perdida. No te saltes el depósito para que reservar se sienta más casual; un espacio gratis tiene una tasa de inasistencia mucho más alta que uno pagado, y esa diferencia es justo el punto de este arreglo. No lo lances en todos los servicios a la vez — elige los dos o tres que más confianza te dan para cotizar sin ver, córrelos un mes, y expande una vez que veas reservas reales llegando fuera de horario. Y no quites el número de teléfono: algunos clientes siempre van a preferir llamar, y forzar a todos por un widget solo mueve la fricción en vez de quitarla.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto necesita un desarrollador ni un sitio nuevo. Es una tarde con una herramienta de agenda que puedes cancelar si no funciona, conectada a un calendario que ya tienes. Si las llamadas perdidas son el problema más grande detrás de esto — el teléfono suena y nadie contesta, sea trabajo estándar o no — [el arreglo para eso corre junto con este](/blog/missed-calls-lost-jobs-dfw). Y si no sabes cuánto de tu negocio de [remodelación de hogar](/industries/home-improvement) se está escapando por huecos como este, el [Diagnóstico](/diagnostic) es una revisión humana de una semana hecha para encontrar el resto antes de que gastes otro dólar en anuncios.',
        },
      ],
    },
  },
  {
    slug: { en: 'ai-mode-search-console-dallas', es: 'consultas-modo-ia-search-console-dallas' },
    title: {
      en: 'Google Search Console now shows AI Mode questions — what a Dallas business does with them',
      es: 'Google Search Console ahora muestra preguntas del Modo IA — qué hace con ellas un negocio en Dallas',
    },
    excerpt: {
      en: 'Search Console is quietly logging the full sentences people type into Google’s AI Mode. Most of it is noise, but a few lines are your customers’ exact words — and they’re free. Here’s the four-step way to use them this week.',
      es: 'Search Console está registrando en silencio las frases completas que la gente escribe en el Modo IA de Google. La mayoría es ruido, pero unas cuantas líneas son las palabras exactas de tus clientes — y son gratis. Así se aprovechan esta semana, en cuatro pasos.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-09-29',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: aiModeSearchConsoleCover,
    coverAlt: {
      en: 'A dense tangle of thin lines passing through a narrow filter, with a single bright orange thread emerging clean on the other side.',
      es: 'Una maraña densa de líneas finas que atraviesa un filtro estrecho, con un solo hilo naranja brillante saliendo limpio del otro lado.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'AI Mode Queries in Search Console: Dallas Guide | Astratta',
      es: 'Consultas del Modo IA en Search Console Dallas | Astratta',
    },
    metaDescription: {
      en: 'Search Console now logs AI Mode questions. Here’s how a Dallas business finds the ones worth answering, turns them into FAQs, and ignores the noise this week.',
      es: 'Search Console ya registra preguntas del Modo IA. Así encuentra un negocio en Dallas las que valen la pena, las vuelve preguntas frecuentes e ignora el ruido.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Search Engine Journal reported this week that Google Search Console is recording what people type into Google’s AI Mode — which means a Dallas–Fort Worth business owner may already have their customers’ exact wording sitting in a report they can open for free. Google’s own documentation says AI Overviews and AI Mode activity lands in the regular Search Console performance report, and that a follow-up question asked inside AI Mode counts as a brand-new query.',
        },
        {
          kind: 'paragraph',
          text: 'The catch is that the data is messy. When someone answers the AI with “yes, go on” and your page appears in what comes back, Search Console logs an impression against that phrase. Analysts who sorted the fragments found seven kinds: reply artifacts, pivot follow-ups, conversational questions, tracker probes, agent harnesses, pasted strings, and a review pile. Only a couple of those are useful to a local business — and finding them is the whole job.',
        },
        { kind: 'heading', text: 'Why this matters in Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'For years, local search meant two or three words: “roofer Plano,” “med spa Frisco.” Someone typing to an AI writes the way they’d talk to a neighbor — a full sentence with the neighborhood, the problem, and often the worry attached. **That sentence is the closest thing to a customer interview you can get without picking up the phone, and it costs nothing.** The owners who read it will write pages that answer the real question. The rest will keep guessing at keywords.',
        },
        {
          kind: 'paragraph',
          text: 'A Frisco med spa and a Garland contractor will see completely different questions, which is the point: the report is specific to your site, your services and your part of town.',
        },
        {
          kind: 'paragraph',
          text: 'It also changes the mood around AI search. The loud version says AI will eat your clicks and there’s nothing to do. The quieter fact is that this report hands you the questions your prospects are asking before they choose anyone. If you already worked on [being the one business AI recommends](/blog/ai-one-recommendation-dallas), this is the raw material for the next step.',
        },
        { kind: 'heading', text: '1. Filter for long queries' },
        {
          kind: 'paragraph',
          text: 'Open Search Console, go to Performance, then Search results, and add a Query filter set to “Custom (regex).” Paste ([^ ]+ ){6,}[^ ]+ to keep only queries of seven words or more. **Long queries are where the conversational fragments hide, and short ones are the keywords you already know.** Set the date range to the last three months and sort by impressions.',
        },
        {
          kind: 'paragraph',
          text: 'Sort by impressions, not clicks. AI Mode impressions rarely come with clicks, so the click column will look empty; impressions are the signal that your page was pulled into an answer. If a long query shows impressions but the wrong page is appearing — a blog post where a service page should be — note that too. That mismatch is the cheapest fix on the whole list.',
        },
        { kind: 'heading', text: '2. Throw out the noise' },
        {
          kind: 'paragraph',
          text: 'Scan the list and delete anything that isn’t a person asking something. Reply artifacts like “yes go on,” long pasted blocks of text, and strings that read like a bot or a test script all go. **Keep only lines that sound like a customer: a service, a place, a price worry, a “how long does it take.”** Expect most of the list to disappear. Three to five good lines is a win.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Most of the list is noise — the few lines that survive the filter are your customers’ own words.',
          src: aiModeSearchConsoleNoiseFilter,
          alt: 'A wide funnel of tangled grey lines narrowing into a clean stream, with three small orange dots gathered at the outlet.',
        },
        { kind: 'heading', text: '3. Turn each survivor into an FAQ answer' },
        {
          kind: 'paragraph',
          text: 'Take each question and put it, in the customer’s own words, as a heading on the service page it belongs to. Answer it in the first two sentences, then add the detail. If the honest answer depends on the job, say what it depends on. **A page that answers the exact question in plain language is a page an AI can quote and a person can trust.** A [home improvement](/industries/home-improvement) contractor with a line about “how long a roof replacement takes in Dallas” should have that question, with a straight answer, on the roofing page.',
        },
        {
          kind: 'paragraph',
          text: 'Keep the answer honest. If the question is about price, give the range you actually charge or explain what moves it; vague answers get skipped by people and by AI alike. A restaurant can do the same with catering and private events, a med spa with downtime and consultations, a contractor with permits and timelines. Use your own real details, never a number borrowed from a competitor’s page.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'The customer’s question, copied word for word, is the best heading your service page can have.',
          src: aiModeSearchConsoleQuestionToFaq,
          alt: 'A speech bubble shape unfolding into a tidy page layout, with a single orange line linking the question to its answer block.',
        },
        { kind: 'heading', text: '4. Write down today’s baseline' },
        {
          kind: 'paragraph',
          text: 'Before you publish anything, note how many long queries you have and their total impressions. **Without a starting number you’ll never know whether the new answers did anything.** Check again in thirty days. Don’t expect a spike — impressions from AI Mode don’t always turn into visits — but watch whether your service pages start appearing against the questions you answered. Put a reminder on the calendar for the same day next month and give it twenty minutes. That is the entire maintenance.',
        },
        {
          kind: 'quote',
          text: 'The best keyword research you’ll do this year is reading what your customers already asked.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Don’t pay for an “AI query tracker” — the report is free and already yours. Don’t chase every strange line; a fragment that no customer would type isn’t a customer. Don’t rewrite your whole site around this; five good answers on the right pages beat fifty rushed ones. And don’t drop the basics: your [Google Business Profile](/blog/outdated-google-profile-dfw) and clear service pages still do the heavy lifting. **This is a reading exercise, not a rebuild.**',
        },
        {
          kind: 'paragraph',
          text: 'Also skip the urge to turn every question into a new blog post. Most of them belong as a short answer on a page you already have. Write a new page only when three or more questions point at the same topic and nothing on your site covers it.',
        },
        {
          kind: 'paragraph',
          text: 'If you open the report and can’t tell which lines are real customers, or you realize your site has no page that could answer them, that’s a structure problem, not a keyword problem. The free [Growth Score](/growth-score) takes four minutes and shows where your site stands. And the [Diagnostic](/diagnostic) is a human review that finds the pages and questions you’re missing before you spend on anything else.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Search Engine Journal reportó esta semana que Google Search Console está registrando lo que la gente escribe en el Modo IA de Google — así que un dueño de negocio en Dallas–Fort Worth puede tener las palabras exactas de sus clientes en un reporte que abre gratis. La propia documentación de Google dice que la actividad de AI Overviews y del Modo IA aparece en el reporte normal de rendimiento de Search Console, y que una pregunta de seguimiento dentro del Modo IA cuenta como una consulta nueva.',
        },
        {
          kind: 'paragraph',
          text: 'El problema es que los datos vienen sucios. Cuando alguien le responde a la IA “sí, sigue” y tu página aparece en lo que vuelve, Search Console anota una impresión contra esa frase. Los analistas que clasificaron los fragmentos encontraron siete tipos: respuestas sueltas, giros de seguimiento, preguntas conversacionales, sondas de rastreadores, agentes automáticos, textos pegados y un montón por revisar. Solo un par sirve para un negocio local — y encontrarlos es todo el trabajo.',
        },
        { kind: 'heading', text: 'Por qué importa en Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'Durante años, la búsqueda local eran dos o tres palabras: “techador Plano”, “med spa Frisco”. Quien le escribe a una IA lo hace como le hablaría a un vecino — una frase completa con la zona, el problema y, muchas veces, la duda. **Esa frase es lo más parecido a una entrevista con tu cliente que puedes conseguir sin levantar el teléfono, y no cuesta nada.** Los dueños que la lean van a escribir páginas que respondan la pregunta real. Los demás seguirán adivinando palabras clave.',
        },
        {
          kind: 'paragraph',
          text: 'Un med spa en Frisco y un contratista en Garland verán preguntas totalmente distintas, y ese es el punto: el reporte es específico de tu sitio, tus servicios y tu zona de la ciudad.',
        },
        {
          kind: 'paragraph',
          text: 'También cambia el tono de la conversación sobre la IA. La versión ruidosa dice que la IA se va a comer tus clics y que no hay nada que hacer. Lo que casi no se cuenta es que este reporte te entrega las preguntas de tus prospectos antes de que elijan a nadie. Si ya trabajaste en [ser el negocio que la IA recomienda](/blog/ai-one-recommendation-dallas), esta es la materia prima del siguiente paso.',
        },
        { kind: 'heading', text: '1. Filtra las consultas largas' },
        {
          kind: 'paragraph',
          text: 'Entra a Search Console, ve a Rendimiento, luego a Resultados de búsqueda, y agrega un filtro de Consulta en “Personalizado (regex)”. Pega ([^ ]+ ){6,}[^ ]+ para quedarte solo con consultas de siete palabras o más. **Los fragmentos conversacionales se esconden en las consultas largas; las cortas son las palabras clave que ya conoces.** Fija el rango en los últimos tres meses y ordena por impresiones.',
        },
        {
          kind: 'paragraph',
          text: 'Ordena por impresiones, no por clics. Las impresiones del Modo IA casi nunca traen clics, así que la columna de clics se verá vacía; las impresiones son la señal de que tu página entró en una respuesta. Si una consulta larga tiene impresiones pero aparece la página equivocada — una entrada del blog donde debería salir una página de servicio — anótalo también. Ese desajuste es el arreglo más barato de toda la lista.',
        },
        { kind: 'heading', text: '2. Descarta el ruido' },
        {
          kind: 'paragraph',
          text: 'Recorre la lista y borra todo lo que no sea una persona preguntando algo. Las respuestas sueltas tipo “sí sigue”, los bloques largos de texto pegado y las cadenas que parecen de un bot o de un script de prueba se van. **Quédate solo con lo que suene a cliente: un servicio, un lugar, una duda de precio, un “cuánto tarda”.** Es normal que casi toda la lista desaparezca. Tres a cinco líneas buenas ya es un buen resultado.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Casi toda la lista es ruido — las pocas líneas que pasan el filtro son las palabras de tus clientes.',
          src: aiModeSearchConsoleNoiseFilter,
          alt: 'Un embudo ancho de líneas grises enredadas que se angosta hasta un flujo limpio, con tres puntos naranjas pequeños reunidos en la salida.',
        },
        { kind: 'heading', text: '3. Convierte cada sobreviviente en una respuesta' },
        {
          kind: 'paragraph',
          text: 'Toma cada pregunta y ponla, con las palabras del cliente, como título en la página del servicio que le corresponde. Respóndela en las dos primeras frases y luego agrega el detalle. Si la respuesta honesta depende del trabajo, di de qué depende. **Una página que responde la pregunta exacta en lenguaje claro es una página que una IA puede citar y una persona puede creerle.** Un contratista de [remodelación del hogar](/industries/home-improvement) con una línea sobre “cuánto tarda cambiar un techo en Dallas” debe tener esa pregunta, con respuesta directa, en su página de techos.',
        },
        {
          kind: 'paragraph',
          text: 'Que la respuesta sea honesta. Si la pregunta es de precio, da el rango que de verdad cobras o explica qué lo mueve; las respuestas vagas las saltan tanto las personas como la IA. Un restaurante puede hacer lo mismo con catering y eventos privados, un med spa con el tiempo de recuperación y las consultas, un contratista con permisos y plazos. Usa tus propios datos reales, nunca una cifra prestada de la página de un competidor.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'La pregunta del cliente, copiada tal cual, es el mejor título que puede tener tu página de servicio.',
          src: aiModeSearchConsoleQuestionToFaq,
          alt: 'Una forma de burbuja de diálogo que se despliega en una página ordenada, con una sola línea naranja uniendo la pregunta con su bloque de respuesta.',
        },
        { kind: 'heading', text: '4. Anota el punto de partida de hoy' },
        {
          kind: 'paragraph',
          text: 'Antes de publicar nada, apunta cuántas consultas largas tienes y sus impresiones totales. **Sin un número de partida nunca sabrás si las respuestas nuevas sirvieron de algo.** Vuelve a mirar en treinta días. No esperes un salto — las impresiones del Modo IA no siempre se vuelven visitas — pero fíjate si tus páginas de servicio empiezan a aparecer con las preguntas que respondiste. Deja un recordatorio en el calendario para el mismo día del mes siguiente y dedícale veinte minutos. Ese es todo el mantenimiento.',
        },
        {
          kind: 'quote',
          text: 'La mejor investigación de palabras clave que harás este año es leer lo que tus clientes ya preguntaron.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'No pagues por un “rastreador de consultas de IA” — el reporte es gratis y ya es tuyo. No persigas cada línea rara; un fragmento que ningún cliente escribiría no es un cliente. No rehagas todo tu sitio por esto; cinco buenas respuestas en las páginas correctas valen más que cincuenta hechas de prisa. Y no sueltes lo básico: tu [perfil de Google](/blog/outdated-google-profile-dfw) y unas páginas de servicio claras siguen haciendo el trabajo pesado. **Esto es un ejercicio de lectura, no una reconstrucción.**',
        },
        {
          kind: 'paragraph',
          text: 'Tampoco conviertas cada pregunta en una entrada nueva del blog. La mayoría cabe como una respuesta corta en una página que ya tienes. Escribe una página nueva solo cuando tres o más preguntas apunten al mismo tema y nada en tu sitio lo cubra.',
        },
        {
          kind: 'paragraph',
          text: 'Si abres el reporte y no distingues qué líneas son clientes reales, o descubres que tu sitio no tiene ninguna página que pueda responderlas, eso es un problema de estructura, no de palabras clave. El [Growth Score](/growth-score) gratuito toma cuatro minutos y te muestra dónde está tu sitio. Y el [Diagnóstico](/diagnostic) es una revisión humana que encuentra las páginas y las preguntas que te faltan antes de que gastes en cualquier otra cosa.',
        },
      ],
    },
  },
  {
    slug: { en: 'reviews-stuck-on-google-dallas', es: 'resenas-atrapadas-en-google-dallas' },
    title: {
      en: 'Your Dallas business has great Google reviews that never reach your website',
      es: 'Tu negocio en Dallas tiene excelentes reseñas en Google que nunca llegan a tu sitio web',
    },
    excerpt: {
      en: 'Five-star reviews sitting only on Google can’t sell for you on the page where a customer decides. Here’s the five-step, no-agency way to move them next to the button this week.',
      es: 'Las reseñas de cinco estrellas que viven solo en Google no venden por ti en la página donde el cliente decide. Así las pones junto al botón esta semana, en cinco pasos y sin agencia.',
    },
    category: 'web-conversion',
    publishedAt: '2026-10-01',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'reviews',
    coverImage: reviewsStuckOnGoogleCover,
    coverAlt: {
      en: 'A glowing orange thread of light locked inside a sealed glass box, while an empty open doorway stands beside it in the dark.',
      es: 'Un hilo de luz naranja encerrado en una caja de cristal sellada, mientras una puerta abierta y vacía queda a su lado en la oscuridad.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Google Reviews Not Selling? A Dallas Fix | Astratta',
      es: 'Reseñas de Google que no venden: arreglo Dallas | Astratta',
    },
    metaDescription: {
      en: 'Great Google reviews but few new customers? A Dallas business can fix it in five steps: put the proof next to the button and measure it, no agency needed.',
      es: '¿Reseñas excelentes en Google pero pocos clientes nuevos? Un negocio en Dallas lo arregla en cinco pasos: pon la prueba junto al botón y mídela, sin agencia.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'You’ve got a wall of five-star reviews on Google, the customers who wrote them were genuinely happy, and the phone still isn’t ringing the way it should. If you run a Dallas–Fort Worth business and that sounds familiar, the problem usually isn’t the reviews. It’s where they live.',
        },
        {
          kind: 'paragraph',
          text: 'In three of the audits we’ve run for local businesses — a restaurant, an auto dealer and our own agency — the same pattern showed up. The Google profile was full of warm, specific praise. The website had none of it: no quote, no star rating, no link. A new customer landing on the site saw a business making claims, with the proof sitting on a different site entirely.',
        },
        { kind: 'heading', text: 'Why good reviews don’t sell on their own' },
        {
          kind: 'paragraph',
          text: 'A lot of visitors arrive at your website from an Instagram post, a referral text or an ad, and make their decision right there. **If the proof isn’t on the page where the decision happens, it might as well not exist for that visit.** Asking a stranger to leave your site, find your Google listing and scroll is asking a lot.',
        },
        {
          kind: 'paragraph',
          text: 'Reviews are also stored in a format that’s hard to use. They sit in one long list, mixed with one-word ratings. The three that would actually calm a nervous buyer — the ones describing a specific job, a specific problem and how it ended — are buried under dozens that just say “great service.”',
        },
        { kind: 'heading', text: '1. Pick the five reviews that answer a worry' },
        {
          kind: 'paragraph',
          text: 'Open your Google Business Profile and read your reviews with one question: which ones would calm a stranger who’s about to spend money with you? Pick five that name a real job, a real problem and how it turned out. “They showed up when they said and the quote didn’t change” beats “great work!” **A review that answers a buyer’s fear is worth more than ten that only say thanks.** Copy them word for word. Don’t tidy the grammar, and never write one yourself.',
        },
        { kind: 'heading', text: '2. Put them next to the button' },
        {
          kind: 'paragraph',
          text: 'Place those reviews on the service page or contact page, right beside the phone number or the form — not on a separate “Testimonials” page nobody visits. Under each one, add the reviewer’s name as Google shows it, the service, and a small “See it on Google” link to your profile. **Proof placed beside the decision does more than proof placed in a gallery.**',
        },
        {
          kind: 'paragraph',
          text: 'If you edit the site yourself in Squarespace, Wix or WordPress, this is a text block and a link. It takes under an hour.',
        },
        {
          kind: 'image',
          variant: 'proof',
          caption: 'Proof only counts where the decision is made — next to the button, not three clicks away.',
          src: reviewsStuckOnGoogleProofBesideButton,
          alt: 'A single bright orange line running from a cluster of small glowing points straight into a rounded button shape.',
        },
        { kind: 'heading', text: '3. State the rating and where it comes from' },
        {
          kind: 'paragraph',
          text: 'Near the top of the page, write your current star rating and review count, and say where they come from: the real rating, the real number, then “on Google.” Read both from your profile on the day you publish, and update them when you check next month. **A number with a named source is believable; a badge that says “trusted” is not.** If your rating isn’t perfect, show it anyway. Rounding up is the quickest way to lose a reader.',
        },
        { kind: 'heading', text: '4. Reuse the same words on social' },
        {
          kind: 'paragraph',
          text: 'Take a screenshot of the same five reviews, crop out anything private, and save them as an Instagram Highlight called “Reviews” or “Clients.” Put your rating in your bio line. If you use Stories to answer questions, answer with a review instead of a pitch. **The review does the selling; your job is only to put it where people are already looking.**',
        },
        {
          kind: 'image',
          variant: 'reviews',
          caption: 'The same five reviews, shown on the site and on social, are one piece of proof doing two jobs.',
          src: reviewsStuckOnGoogleOneProofManyPlaces,
          alt: 'One glowing orange point casting identical soft rays toward three different rounded screen shapes.',
        },
        { kind: 'heading', text: '5. Ask for the next one at the moment of the sale' },
        {
          kind: 'paragraph',
          text: 'Text your review link the same day the job finishes, while the customer is still pleased. Add one line: “If you can, mention what we did and how it went.” That nudge is why your next reviews will describe jobs instead of just praising. **Specific reviews don’t happen by luck; they happen because someone asked a specific question.**',
        },
        {
          kind: 'paragraph',
          text: 'Never offer a discount or a gift in exchange for a review, and never ask only your happiest customers. Google’s policies restrict both.',
        },
        { kind: 'heading', text: 'How to measure it' },
        {
          kind: 'paragraph',
          text: 'Before you change anything, write down two numbers from the last 30 days. In Google Business Profile, open Performance and note website clicks and calls. In Google Analytics 4, open Reports, then Engagement, then Pages and screens, find the page where you added the reviews, and note its key events — form submissions or taps on the phone number — next to its views. If those events aren’t set up yet, set them up first.',
        },
        {
          kind: 'paragraph',
          text: 'Check again after 30 days. **The number that matters is how many visitors to that one page contact you, not total traffic,** because traffic can rise while the page does worse. On a small site a handful of contacts won’t prove anything, so look at the direction over two months.',
        },
        {
          kind: 'quote',
          text: 'Your best sales copy is already written — it’s sitting on Google, signed by your customers.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t buy a plug-in or service that promises to “boost” your reviews; it’s a fast way to get a profile flagged. Don’t invent reviews, and don’t polish real ones — customers can tell. Don’t hide everything in a rotating slider that moves before anyone reads it. And don’t add reviews to the site while the rest of your presence sends mixed signals: if your profile lists old hours or the wrong phone number, [fix that first](/blog/outdated-google-profile-dfw).',
        },
        {
          kind: 'paragraph',
          text: 'If you finish all five steps and the page still doesn’t bring in contacts, the problem is probably the page itself — the offer, the layout, the path to the button. The free [Growth Score](/growth-score) takes four minutes and shows where your site is leaking. And the [Diagnostic](/diagnostic) is a seven-day human review of your site and profile that tells you exactly what to fix first.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Tienes un muro de reseñas de cinco estrellas en Google, los clientes que las escribieron quedaron contentos de verdad, y aun así el teléfono no suena como debería. Si manejas un negocio en Dallas–Fort Worth y esto te suena, casi nunca el problema son las reseñas. Es dónde viven.',
        },
        {
          kind: 'paragraph',
          text: 'En tres de las auditorías que hemos hecho a negocios locales — un restaurante, un concesionario de autos y nuestra propia agencia — apareció el mismo patrón. El perfil de Google estaba lleno de elogios cálidos y concretos. El sitio web no tenía nada de eso: ni una cita, ni las estrellas, ni un enlace. Un cliente nuevo que llegaba al sitio veía a un negocio que afirmaba cosas, con la prueba guardada en otro sitio completamente distinto.',
        },
        { kind: 'heading', text: 'Por qué las buenas reseñas no venden solas' },
        {
          kind: 'paragraph',
          text: 'Muchos visitantes llegan a tu web desde una publicación de Instagram, un mensaje de un conocido o un anuncio, y deciden ahí mismo. **Si la prueba no está en la página donde se decide, para esa visita es como si no existiera.** Pedirle a un desconocido que salga de tu sitio, busque tu ficha de Google y se ponga a bajar es pedir demasiado.',
        },
        {
          kind: 'paragraph',
          text: 'Además, las reseñas están guardadas en un formato difícil de usar. Viven en una lista larga, mezcladas con calificaciones de una sola palabra. Las tres que de verdad tranquilizarían a un comprador con dudas — las que cuentan un trabajo concreto, un problema concreto y cómo terminó — quedan enterradas bajo decenas que solo dicen “excelente servicio”.',
        },
        { kind: 'heading', text: '1. Elige las cinco reseñas que contestan una duda' },
        {
          kind: 'paragraph',
          text: 'Abre tu Perfil de Negocio en Google y lee tus reseñas con una sola pregunta: ¿cuáles tranquilizarían a un desconocido a punto de gastar dinero contigo? Elige cinco que nombren un trabajo real, un problema real y cómo salió. “Llegaron cuando dijeron y la cotización no cambió” le gana a “¡buen trabajo!”. **Una reseña que contesta el miedo del comprador vale más que diez que solo dan las gracias.** Cópialas palabra por palabra. No les arregles la gramática y nunca escribas una tú.',
        },
        { kind: 'heading', text: '2. Ponlas junto al botón' },
        {
          kind: 'paragraph',
          text: 'Coloca esas reseñas en la página del servicio o en la de contacto, justo al lado del teléfono o del formulario — no en una página aparte de “Testimonios” que nadie visita. Debajo de cada una agrega el nombre del cliente tal como lo muestra Google, el servicio y un pequeño enlace “Ver en Google” a tu perfil. **La prueba puesta junto a la decisión pesa más que la prueba puesta en una galería.**',
        },
        {
          kind: 'paragraph',
          text: 'Si editas tu sitio tú mismo en Squarespace, Wix o WordPress, esto es un bloque de texto y un enlace. Toma menos de una hora.',
        },
        {
          kind: 'image',
          variant: 'proof',
          caption: 'La prueba solo cuenta donde se decide — junto al botón, no a tres clics de distancia.',
          src: reviewsStuckOnGoogleProofBesideButton,
          alt: 'Una sola línea naranja brillante que va de un grupo de pequeños puntos luminosos directo a la forma de un botón redondeado.',
        },
        { kind: 'heading', text: '3. Muestra tu calificación y de dónde sale' },
        {
          kind: 'paragraph',
          text: 'Cerca del inicio de la página, escribe tu calificación actual y el número de reseñas, y di de dónde vienen: la calificación real, la cifra real y luego “en Google”. Léelas de tu perfil el día que publiques y actualízalas cuando revises el mes que viene. **Un número con fuente nombrada se cree; una insignia que dice “confiable” no.** Si tu calificación no es perfecta, muéstrala igual. Redondear hacia arriba es la forma más rápida de perder al lector.',
        },
        { kind: 'heading', text: '4. Usa las mismas palabras en redes' },
        {
          kind: 'paragraph',
          text: 'Haz captura de esas mismas cinco reseñas, recorta lo privado y guárdalas como un Destacado de Instagram llamado “Reseñas” o “Clientes”. Pon tu calificación en la línea de la biografía. Si usas Stories para responder preguntas, responde con una reseña en lugar de un discurso de venta. **La reseña hace la venta; tu trabajo es solo ponerla donde la gente ya está mirando.**',
        },
        {
          kind: 'image',
          variant: 'reviews',
          caption: 'Las mismas cinco reseñas, en el sitio y en redes, son una sola prueba haciendo dos trabajos.',
          src: reviewsStuckOnGoogleOneProofManyPlaces,
          alt: 'Un punto naranja brillante que lanza rayos suaves idénticos hacia tres formas de pantalla redondeadas distintas.',
        },
        { kind: 'heading', text: '5. Pide la siguiente en el momento de la venta' },
        {
          kind: 'paragraph',
          text: 'Manda por texto el enlace para reseñar el mismo día que termina el trabajo, mientras el cliente sigue contento. Agrega una línea: “Si puedes, cuéntanos qué hicimos y cómo te fue.” Ese empujón es la razón por la que tus próximas reseñas describirán trabajos en vez de solo elogiar. **Las reseñas concretas no llegan por suerte; llegan porque alguien hizo una pregunta concreta.**',
        },
        {
          kind: 'paragraph',
          text: 'Nunca ofrezcas un descuento o un regalo a cambio de una reseña, y nunca le pidas reseña solo a tus clientes más felices. Las políticas de Google restringen ambas cosas.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Antes de cambiar nada, anota dos números de los últimos 30 días. En el Perfil de Negocio de Google, abre Rendimiento y apunta los clics al sitio web y las llamadas. En Google Analytics 4, abre Informes, luego Participación, luego Páginas y pantallas, busca la página donde pusiste las reseñas y anota sus eventos clave — envíos del formulario o toques al número de teléfono — junto a sus vistas. Si esos eventos todavía no están configurados, configúralos primero.',
        },
        {
          kind: 'paragraph',
          text: 'Vuelve a mirar a los 30 días. **El número que importa es cuántos visitantes de esa página te contactan, no el tráfico total,** porque el tráfico puede subir mientras la página rinde peor. En un sitio pequeño un puñado de contactos no prueba nada, así que fíjate en la tendencia a lo largo de dos meses.',
        },
        {
          kind: 'quote',
          text: 'Tu mejor texto de ventas ya está escrito — está en Google, firmado por tus clientes.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No compres un plugin o servicio que prometa “impulsar” tus reseñas; es una forma rápida de que marquen tu perfil. No inventes reseñas ni pulas las reales — los clientes lo notan. No lo escondas todo en un carrusel que se mueve antes de que nadie lo lea. Y no agregues reseñas al sitio mientras el resto de tu presencia manda señales cruzadas: si tu perfil muestra horarios viejos o un teléfono equivocado, [arregla eso primero](/blog/outdated-google-profile-dfw).',
        },
        {
          kind: 'paragraph',
          text: 'Si terminas los cinco pasos y la página igual no trae contactos, el problema probablemente es la página misma — la oferta, el diseño, el camino hasta el botón. El [Growth Score](/growth-score) gratuito toma cuatro minutos y te muestra dónde se está yendo la gente en tu sitio. Y el [Diagnóstico](/diagnostic) es una revisión humana de siete días de tu sitio y tu perfil que te dice exactamente qué arreglar primero.',
        },
      ],
    },
  },
  {
    slug: { en: 'ai-fan-out-queries-dallas', es: 'consultas-fan-out-ia-dallas' },
    title: {
      en: 'AI assistants now search for your customers — what a Dallas business should answer first',
      es: 'Los asistentes de IA ya buscan por tus clientes — qué debe responder primero un negocio en Dallas',
    },
    excerpt: {
      en: 'ChatGPT turns one customer question into several narrower searches, and it leans on sources it trusts. Here’s what that means for a Dallas–Fort Worth business, and the three things to do this week.',
      es: 'ChatGPT convierte una pregunta del cliente en varias búsquedas más precisas, y se apoya en fuentes en las que confía. Esto es lo que significa para un negocio de Dallas–Fort Worth y las tres cosas que hacer esta semana.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-10-06',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: aiFanOutCover,
    coverAlt: {
      en: 'A single orange thread splitting into many fine indigo lines that fan out to small tiles and come back together at one bright point.',
      es: 'Un solo hilo naranja que se divide en muchas líneas finas índigo, se abre hacia pequeños recuadros y vuelve a juntarse en un punto brillante.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'AI Fan-Out Queries: A Dallas Business Guide | Astratta',
      es: 'Consultas fan-out de IA: guía para Dallas | Astratta',
    },
    metaDescription: {
      en: 'ChatGPT now turns one customer question into several searches. Here’s what a Dallas business should answer first, and what to do this week to get named.',
      es: 'ChatGPT ya convierte una pregunta del cliente en varias búsquedas. Esto es lo que debe responder primero un negocio en Dallas y qué hacer esta semana.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Search Engine Journal published an analysis this week of how ChatGPT searches on a person’s behalf, and it matters if you run a Dallas–Fort Worth business. When someone asks ChatGPT a question, it doesn’t run one search. It splits the question into several narrower searches, called fan-out queries, and builds one answer from what comes back.',
        },
        {
          kind: 'paragraph',
          text: 'The same analysis found that ChatGPT often limits those searches to specific websites using the site: operator. In plain terms, it appears to lean on sources it already considers trustworthy instead of searching the whole web equally.',
        },
        { kind: 'heading', text: 'Why this matters in Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'Picture someone typing “who can redo my kitchen floors in Plano without a three-month wait.” They aren’t searching “flooring Plano” anymore. The assistant breaks that sentence into smaller questions — cost, timeline, reviews, who works nearby — and looks for a page that answers each one. (That example is ours, to illustrate the idea.)',
        },
        {
          kind: 'paragraph',
          text: 'Many local sites are built around the generic term: one services page, one headline, one phone number. That page competes for “dentist in Fort Worth” against every other dentist, and it never answers the follow-up questions. **The buying decision no longer happens on the generic keyword; it happens in the specific questions underneath it.**',
        },
        {
          kind: 'paragraph',
          text: 'Take two hypothetical Dallas roofers. One has a single page that says “Roofing in Dallas — call us.” The other has a page explaining how it prices a storm-damage repair, how long the work takes and which neighborhoods it covers. When an assistant goes looking for an answer about cost, only one of them has anything to find.',
        },
        {
          kind: 'paragraph',
          text: 'It also explains why monthly search volume can mislead you. A question asked a few times a month looks worthless in a keyword tool, yet it can be exactly the sub-question an assistant needs answered before it names a business. That’s our reading of the mechanism, not a measured number.',
        },
        {
          kind: 'paragraph',
          text: 'If you already worked on [being the one business AI recommends](/blog/ai-one-recommendation-dallas), or on [reading the questions in Search Console](/blog/ai-mode-search-console-dallas), this is the next layer: deciding which questions deserve a full answer on your own site.',
        },
        { kind: 'heading', text: 'What to do this week' },
        {
          kind: 'paragraph',
          text: 'You don’t need new software for any of this. You need an hour, a notepad and the honest answers you already give customers every week.',
        },
        { kind: 'heading', text: '1. Write down the five questions people ask before they buy' },
        {
          kind: 'paragraph',
          text: 'Open last month’s texts, emails and call notes. List the questions that came up before someone hired you: price range, how long it takes, what can go wrong, whether you serve their city, what happens afterward. Five is plenty.',
        },
        {
          kind: 'paragraph',
          text: 'A Garland remodeler will hear permit and timeline questions; a Frisco med spa will hear about downtime and who performs the treatment. **The questions customers ask you out loud are the same ones an assistant is asking for them.** Your [industry](/industries/home-improvement) changes the list, not the method.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'One customer question becomes several searches — the business that answers the most precise one is the one that gets named.',
          src: aiFanOutOnePromptManySearches,
          alt: 'A single speech bubble outline on the left splitting into five fine lines that reach five small tiles, one of them glowing orange.',
        },
        { kind: 'heading', text: '2. Answer the heaviest one completely, on your own site' },
        {
          kind: 'paragraph',
          text: 'Pick the question with the most buying weight — usually price or timeline — and give it its own page or its own section. Answer it in the first two sentences, then add the detail: an honest range, what moves it up or down, and what you do about it. Mention the city and the neighborhoods you actually serve, naturally.',
        },
        {
          kind: 'paragraph',
          text: 'Write what you’d say across the counter, not what you think sounds professional. If the honest answer is “it depends,” say what it depends on. That specificity is what separates a page worth quoting from one that only exists.',
        },
        {
          kind: 'paragraph',
          text: 'If you’d rather talk than write, record a short video answering it step by step and put it on the same page with a few lines of text beside it. **One page that fully answers one real decision is worth more than ten pages repeating the same keyword.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'A page built around one real decision gives a buyer, and an assistant, something specific to point to.',
          src: aiFanOutOnePageOneDecision,
          alt: 'One tall page shape with a single bold orange line running through its center, beside several faint empty page outlines.',
        },
        { kind: 'heading', text: '3. Make your name look the same everywhere' },
        {
          kind: 'paragraph',
          text: 'If assistants lean on sources they trust, a small business earns that trust by being consistent. Check that your Google Business Profile, your website and your main listings all show the same name, address, phone, hours and services. The [local SEO checklist](/blog/local-seo-checklist-dfw) walks through where to look.',
        },
        {
          kind: 'paragraph',
          text: 'Fix the contradictions first, such as an old phone number or a service you stopped offering. **Consistency is how a small business looks trustworthy to a machine,** and it costs nothing but an afternoon.',
        },
        { kind: 'heading', text: 'How to know it worked' },
        {
          kind: 'paragraph',
          text: 'Before you publish, write down how many calls and form submissions your website produced in the last 30 days. You’ll find them in Google Analytics and in the Performance section of your Google Business Profile. Look again in 30 days; don’t expect an overnight jump.',
        },
        {
          kind: 'paragraph',
          text: 'Also add one option to your intake form and your phone script: “ChatGPT or another AI assistant” under “How did you hear about us?” **If new customers start telling you an assistant sent them, you’ll know the page works before any report does.**',
        },
        {
          kind: 'quote',
          text: 'Your customers stopped searching for a keyword. They’re asking for a decision.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Skip any tool that promises to show you every query ChatGPT runs about your business. Nobody outside OpenAI sees all of them, so what you’d be paying for is an estimate. Your own customers’ questions are a better source, and they’re free.',
        },
        {
          kind: 'paragraph',
          text: 'Don’t delete the generic pages you already have, and don’t write fifty thin pages, one per question. Five honest, complete answers beat fifty copies of the same paragraph. And ignore anyone who says search is dead; the way people ask changed, not the fact that they ask.',
        },
        {
          kind: 'paragraph',
          text: 'If you finish the three steps and your site still doesn’t turn those questions into contacts, the problem is probably structure: no page that can hold the answer, or no clear path to the button. The free [Growth Score](/growth-score) takes four minutes and shows where your site is leaking. And the [Diagnostic](/diagnostic) is a seven-day human review of your site and profile that tells you exactly which questions to answer first.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Search Engine Journal publicó esta semana un análisis de cómo busca ChatGPT en nombre de una persona, y te toca de cerca si tienes un negocio en Dallas–Fort Worth. Cuando alguien le hace una pregunta, ChatGPT no hace una sola búsqueda: la divide en varias búsquedas más precisas, llamadas consultas fan-out, y arma una respuesta con lo que encuentra.',
        },
        {
          kind: 'paragraph',
          text: 'El mismo análisis encontró que ChatGPT suele limitar esas búsquedas a sitios concretos con el operador site:. Dicho simple: parece apoyarse en fuentes que ya considera confiables, en lugar de buscar por igual en toda la web.',
        },
        { kind: 'heading', text: 'Por qué importa en Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'Imagina a alguien escribiendo “quién me cambia el piso de la cocina en Plano sin esperar tres meses”. Ya no está buscando “pisos Plano”. El asistente parte esa frase en preguntas más chicas — costo, tiempo, reseñas, quién trabaja cerca — y busca una página que responda cada una. (El ejemplo es nuestro, para ilustrar la idea.)',
        },
        {
          kind: 'paragraph',
          text: 'Muchos sitios locales se construyen alrededor del término genérico: una página de servicios, un titular, un teléfono. Esa página compite por “dentista en Fort Worth” contra todos los demás dentistas y nunca responde las preguntas que vienen después. **La decisión de compra ya no ocurre en la palabra clave genérica; ocurre en las preguntas concretas que hay debajo.**',
        },
        {
          kind: 'paragraph',
          text: 'Piensa en dos roofers hipotéticos de Dallas. Uno tiene una sola página que dice “Techos en Dallas — llámanos”. El otro tiene una página que explica cómo cotiza la reparación de un daño por tormenta, cuánto tarda el trabajo y qué zonas cubre. Cuando un asistente busca una respuesta sobre costo, solo uno de los dos tiene algo que encontrar.',
        },
        {
          kind: 'paragraph',
          text: 'Eso también explica por qué el volumen de búsqueda mensual puede engañarte. Una pregunta que se hace unas pocas veces al mes parece no valer nada en una herramienta de palabras clave, pero puede ser justo la duda que un asistente necesita resolver antes de nombrar un negocio. Es nuestra lectura del mecanismo, no una cifra medida.',
        },
        {
          kind: 'paragraph',
          text: 'Si ya trabajaste en [ser el negocio que la IA recomienda](/blog/ai-one-recommendation-dallas) o en [leer las preguntas en Search Console](/blog/ai-mode-search-console-dallas), esta es la siguiente capa: decidir qué preguntas merecen una respuesta completa en tu propio sitio.',
        },
        { kind: 'heading', text: 'Qué hacer esta semana' },
        {
          kind: 'paragraph',
          text: 'No necesitas software nuevo para nada de esto. Necesitas una hora, una libreta y las respuestas honestas que ya das a tus clientes cada semana.',
        },
        { kind: 'heading', text: '1. Anota las cinco preguntas que la gente hace antes de comprar' },
        {
          kind: 'paragraph',
          text: 'Abre los mensajes, correos y notas de llamadas del mes pasado. Haz la lista de lo que preguntaron antes de contratarte: rango de precio, cuánto tarda, qué puede salir mal, si atiendes su ciudad, qué pasa después. Con cinco basta.',
        },
        {
          kind: 'paragraph',
          text: 'Un remodelador en Garland oirá preguntas de permisos y plazos; un med spa en Frisco, de tiempo de recuperación y de quién hace el tratamiento. **Las preguntas que tus clientes te hacen en voz alta son las mismas que un asistente hace por ellos.** Tu [industria](/industries/home-improvement) cambia la lista, no el método.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Una pregunta del cliente se vuelve varias búsquedas: el negocio que responde la más precisa es el que sale nombrado.',
          src: aiFanOutOnePromptManySearches,
          alt: 'El contorno de una sola burbuja de diálogo a la izquierda que se divide en cinco líneas finas hacia cinco pequeños recuadros, uno de ellos brillando en naranja.',
        },
        { kind: 'heading', text: '2. Responde la más pesada, completa, en tu propio sitio' },
        {
          kind: 'paragraph',
          text: 'Elige la pregunta con más peso de compra — casi siempre precio o plazo — y dale su propia página o su propia sección. Respóndela en las dos primeras frases y luego añade el detalle: un rango honesto, qué lo sube o lo baja y qué haces tú al respecto. Menciona la ciudad y las zonas que de verdad atiendes, con naturalidad.',
        },
        {
          kind: 'paragraph',
          text: 'Escribe lo que dirías en el mostrador, no lo que crees que suena profesional. Si la respuesta honesta es “depende”, di de qué depende. Esa especificidad es lo que separa una página digna de citarse de una que solo existe.',
        },
        {
          kind: 'paragraph',
          text: 'Si prefieres hablar a escribir, graba un video corto que la conteste paso a paso y súbelo a esa misma página con unas líneas de texto al lado. **Una página que responde a fondo una decisión real vale más que diez páginas repitiendo la misma palabra clave.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Una página construida alrededor de una decisión real le da al comprador, y al asistente, algo concreto a lo que señalar.',
          src: aiFanOutOnePageOneDecision,
          alt: 'Una página alta con una sola línea naranja gruesa que la recorre por el centro, junto a varios contornos de páginas vacías y tenues.',
        },
        { kind: 'heading', text: '3. Que tu nombre se vea igual en todas partes' },
        {
          kind: 'paragraph',
          text: 'Si los asistentes se apoyan en fuentes de confianza, un negocio pequeño se la gana siendo consistente. Revisa que tu Perfil de Negocio de Google, tu sitio y tus listados principales muestren el mismo nombre, dirección, teléfono, horario y servicios. La [lista de SEO local](/blog/local-seo-checklist-dfw) te dice dónde mirar.',
        },
        {
          kind: 'paragraph',
          text: 'Arregla primero las contradicciones, como un teléfono viejo o un servicio que ya no ofreces. **La consistencia es la forma en que un negocio pequeño se ve confiable para una máquina,** y solo cuesta una tarde.',
        },
        { kind: 'heading', text: 'Cómo saber si funcionó' },
        {
          kind: 'paragraph',
          text: 'Antes de publicar, anota cuántas llamadas y formularios generó tu sitio en los últimos 30 días. Los encuentras en Google Analytics y en la sección Rendimiento de tu Perfil de Negocio de Google. Vuelve a mirar en 30 días; no esperes un salto de un día para otro.',
        },
        {
          kind: 'paragraph',
          text: 'Agrega además una opción a tu formulario y a tu guion telefónico: “ChatGPT u otro asistente de IA” en la pregunta “¿Cómo nos conociste?”. **Si los clientes nuevos empiezan a decirte que los mandó un asistente, sabrás que la página funciona antes que cualquier reporte.**',
        },
        {
          kind: 'quote',
          text: 'Tus clientes dejaron de buscar una palabra clave. Están pidiendo una decisión.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'Descarta cualquier herramienta que prometa mostrarte todas las consultas que ChatGPT hace sobre tu negocio. Nadie fuera de OpenAI las ve todas, así que lo que pagarías es una estimación. Las preguntas de tus propios clientes son mejor fuente, y son gratis.',
        },
        {
          kind: 'paragraph',
          text: 'No borres las páginas genéricas que ya tienes ni escribas cincuenta páginas flacas, una por pregunta. Cinco respuestas honestas y completas le ganan a cincuenta copias del mismo párrafo. Y no le hagas caso a quien diga que la búsqueda murió: cambió la forma de preguntar, no el hecho de que la gente pregunta.',
        },
        {
          kind: 'paragraph',
          text: 'Si terminas los tres pasos y tu sitio igual no convierte esas preguntas en contactos, el problema probablemente es de estructura: falta una página que pueda sostener la respuesta, o un camino claro hasta el botón. El [Growth Score](/growth-score) gratuito toma cuatro minutos y te muestra dónde se está escapando tu sitio. Y el [Diagnóstico](/diagnostic) es una revisión humana de siete días de tu sitio y tu perfil que te dice qué preguntas responder primero.',
        },
      ],
    },
  },
  {
    slug: { en: 'call-for-price-lost-leads-dallas', es: 'llama-para-cotizar-leads-perdidos-dallas' },
    title: {
      en: 'Why “call for price” is costing a Dallas business its leads — and what to publish instead',
      es: 'Por qué “llama para cotizar” le cuesta clientes a un negocio de Dallas — y qué publicar en su lugar',
    },
    excerpt: {
      en: 'Customers ask “how much?” and then go quiet. For a Dallas–Fort Worth business, the fix is a published price range, and you can do it in an afternoon without hiring anyone.',
      es: 'Los clientes preguntan “¿cuánto cuesta?” y luego desaparecen. Para un negocio de Dallas–Fort Worth, el arreglo es publicar un rango de precio, y se hace en una tarde sin contratar a nadie.',
    },
    category: 'web-conversion',
    publishedAt: '2026-10-08',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'clarity',
    coverImage: callForPriceCover,
    coverAlt: {
      en: 'A closed glass box holding a single orange thread of light, next to an open doorway with a faint path leading through it.',
      es: 'Una caja de vidrio cerrada que guarda un solo hilo de luz naranja, junto a una puerta abierta con un camino tenue que la atraviesa.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Call for Price Is Costing Dallas Leads | Astratta',
      es: 'Llama para cotizar: leads perdidos en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Customers in Dallas ask “how much?” and never buy. Here’s how to replace “call for price” with a clear range and measure whether it brings better leads.',
      es: 'Tus clientes en Dallas preguntan “¿cuánto cuesta?” y no compran. Así reemplazas “llama para cotizar” por un rango claro y mides si trae mejores leads.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'If you run a business in Dallas–Fort Worth, you probably know this message: “Hi, how much for…?” You reply with “it depends, give us a call,” and the conversation goes quiet. The person wasn’t rude and wasn’t lost. They just went to find a number somewhere else.',
        },
        {
          kind: 'paragraph',
          text: 'In three of the audits we’ve run for DFW businesses, the same pattern showed up: product listings with a “call for price” button, or social posts that never mention a cost. Plenty of questions came in. Few turned into sales.',
        },
        { kind: 'heading', text: 'What actually causes it' },
        {
          kind: 'paragraph',
          text: 'People compare before they contact anyone. When they land on your site, they’re trying to answer one private question: “Can I afford this, and is it worth a phone call?” If your page can’t answer it, the safest move for them is to leave.',
        },
        {
          kind: 'paragraph',
          text: '**A hidden price doesn’t protect you from comparison; it just makes you the only option the buyer can’t evaluate.** The competitor who shows a number, even a wide one, gets the call because a number feels like less risk than a blank.',
        },
        {
          kind: 'paragraph',
          text: 'There’s a second cost. Without a range, you get inquiries from people who were never going to buy at your level, and you spend your day on those calls. That’s our reading of the pattern, not a measured number, but it matches what business owners tell us.',
        },
        { kind: 'heading', text: 'Four steps you can do this week' },
        {
          kind: 'paragraph',
          text: 'You don’t need a designer or an agency. You need an hour with your last twenty quotes and a spreadsheet.',
        },
        { kind: 'heading', text: '1. Turn your last quotes into three honest ranges' },
        {
          kind: 'paragraph',
          text: 'Pull your last ten to twenty quotes and group them by your three most-requested services. For each one, write the lowest and highest number you actually charged, and the two or three things that moved it: size, materials, timeline, location.',
        },
        {
          kind: 'paragraph',
          text: 'A Plano flooring contractor might see that square footage and subfloor condition explain most of the spread. (That example is ours, to illustrate the method.) **A range with its reasons attached is more believable than a single number or no number at all,** because the reader can place themselves inside it.',
        },
        { kind: 'heading', text: '2. Replace “call for price” on your website' },
        {
          kind: 'paragraph',
          text: 'On each service or product page, put the range near the top: “Typically $X to $Y,” then one short paragraph on what moves it, then your button. Keep the button, but change what it promises, for example “Get an exact quote for your job.”',
        },
        {
          kind: 'paragraph',
          text: 'Ask for only a name, a phone number and one detail that affects price. Every extra field costs you submissions. If your site can’t hold a section like this, that’s a structure problem, and it’s what a [Foundation](/foundation) rebuild is for.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'A visible range turns a blank into a decision the buyer can make before they ever pick up the phone.',
          src: callForPriceRangeBridge,
          alt: 'A bold orange line bridging a gap between a small glowing point on the left and a rounded button shape on the right.',
        },
        { kind: 'heading', text: '3. Put the number where people already look' },
        {
          kind: 'paragraph',
          text: 'Add the range, or a clear “starting at,” to the text of your next social posts, your Google Business Profile services and your Instagram highlights. If someone sees a price in a Reel caption, the first message you get is no longer “how much?” but “can you do Saturday?”',
        },
        {
          kind: 'paragraph',
          text: 'Use the same number everywhere. A range that says one thing on the site and another on Instagram creates the distrust you were trying to remove.',
        },
        { kind: 'heading', text: '4. Record one video on how you quote' },
        {
          kind: 'paragraph',
          text: 'Film a two-minute clip, with your phone and no script, showing how you build a quote: what you ask, what you measure, what changes the number. Post it on the same page as your range and as a Reel.',
        },
        {
          kind: 'paragraph',
          text: '**People trust a price more when they have watched how it was built.** It also gives you something to send the next time someone asks “how much?” in a DM. If you want more on putting proof next to the decision, see [how reviews stuck on Google can sit beside your button](/blog/reviews-stuck-on-google-dallas).',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Showing how a quote is built answers the question behind “how much?”, which is “can I trust this number?”',
          src: callForPriceQuoteSteps,
          alt: 'Three small rounded steps rising from left to right, joined by a thin orange line that ends at a bright point.',
        },
        { kind: 'heading', text: 'How to measure it' },
        {
          kind: 'paragraph',
          text: 'Your exact metric is the conversion rate from website visit to completed form. Before you change anything, open Google Analytics 4 and go to Reports, then Engagement, then Pages and screens. Write down the visits and form submissions for the page you’ll change over the last 30 days. (Make sure the form submission is marked as a key event first.)',
        },
        {
          kind: 'paragraph',
          text: 'Check again after 30 days. Also keep a simple tally of how many inquiries fit inside your published range. **If submissions hold steady but the share of serious inquiries goes up, the range is working,** even if the raw number of messages drops.',
        },
        {
          kind: 'quote',
          text: 'A price you hide doesn’t protect your margin. It just hands the buyer to the competitor who will say a number.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t publish a number you can’t honor. If the range says $X to $Y, the quote has to land inside it or you have to explain why. Don’t copy a competitor’s price; yours depends on your costs and your work. And don’t bury the range behind a form that says “get pricing.” That’s the same hidden price with an extra step.',
        },
        {
          kind: 'paragraph',
          text: 'Also skip fake “sale” prices to look cheaper. They get remembered the first time the real number shows up on the invoice.',
        },
        {
          kind: 'paragraph',
          text: 'If you do all four steps and the inquiries still don’t turn into jobs, the problem is probably deeper than the price: the offer, the page, or the path to the button. The free [Growth Score](/growth-score) takes four minutes and shows where your site leaks. And the [Diagnostic](/diagnostic) is a seven-day human review of your site and profile that tells you exactly what to fix first.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Si tienes un negocio en Dallas–Fort Worth, seguro conoces este mensaje: “Hola, ¿cuánto cuesta…?”. Respondes “depende, llámanos”, y la conversación se queda en silencio. La persona no fue grosera ni estaba perdida. Simplemente se fue a buscar un número a otro lado.',
        },
        {
          kind: 'paragraph',
          text: 'En tres de las auditorías que hemos hecho a negocios de DFW apareció el mismo patrón: listados de productos con un botón de “llama para el precio”, o publicaciones en redes que nunca mencionan un costo. Llegaban muchas preguntas. Pocas se volvían ventas.',
        },
        { kind: 'heading', text: 'Qué lo causa de verdad' },
        {
          kind: 'paragraph',
          text: 'La gente compara antes de contactar a nadie. Cuando llega a tu sitio, intenta responder una pregunta privada: “¿Me alcanza, y vale la pena una llamada?”. Si tu página no la responde, lo más seguro para ella es irse.',
        },
        {
          kind: 'paragraph',
          text: '**Un precio escondido no te protege de la comparación; solo te convierte en la única opción que el comprador no puede evaluar.** El competidor que muestra un número, aunque sea un rango amplio, se lleva la llamada, porque un número se siente menos riesgoso que un vacío.',
        },
        {
          kind: 'paragraph',
          text: 'Hay un segundo costo. Sin rango, te escriben personas que nunca iban a comprar a tu nivel, y tu día se va en esas llamadas. Es nuestra lectura del patrón, no una cifra medida, pero coincide con lo que nos cuentan los dueños.',
        },
        { kind: 'heading', text: 'Cuatro pasos para esta semana' },
        {
          kind: 'paragraph',
          text: 'No necesitas diseñador ni agencia. Necesitas una hora con tus últimas veinte cotizaciones y una hoja de cálculo.',
        },
        { kind: 'heading', text: '1. Convierte tus últimas cotizaciones en tres rangos honestos' },
        {
          kind: 'paragraph',
          text: 'Saca tus últimas diez a veinte cotizaciones y agrúpalas por tus tres servicios más pedidos. Para cada uno, anota el número más bajo y el más alto que de verdad cobraste, y las dos o tres cosas que lo movieron: tamaño, materiales, plazo, ubicación.',
        },
        {
          kind: 'paragraph',
          text: 'Un contratista de pisos en Plano puede ver que los pies cuadrados y el estado del contrapiso explican casi toda la diferencia. (El ejemplo es nuestro, para ilustrar el método.) **Un rango con sus razones es más creíble que un solo número o que ningún número,** porque quien lee puede ubicarse dentro de él.',
        },
        { kind: 'heading', text: '2. Reemplaza “llama para cotizar” en tu sitio' },
        {
          kind: 'paragraph',
          text: 'En cada página de servicio o producto, pon el rango arriba: “Normalmente de $X a $Y”, luego un párrafo corto sobre qué lo mueve, y después tu botón. Conserva el botón, pero cambia lo que promete, por ejemplo “Pide la cotización exacta de tu trabajo”.',
        },
        {
          kind: 'paragraph',
          text: 'Pide solo un nombre, un teléfono y un dato que afecte el precio. Cada campo extra te cuesta envíos. Si tu sitio no puede sostener una sección así, es un problema de estructura, y para eso sirve reconstruir con [Foundation](/foundation).',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Un rango visible convierte un vacío en una decisión que el comprador puede tomar antes de levantar el teléfono.',
          src: callForPriceRangeBridge,
          alt: 'Una línea naranja gruesa que une un pequeño punto luminoso a la izquierda con la forma de un botón redondeado a la derecha.',
        },
        { kind: 'heading', text: '3. Pon el número donde la gente ya mira' },
        {
          kind: 'paragraph',
          text: 'Agrega el rango, o un “desde” claro, al texto de tus próximas publicaciones, a los servicios de tu Perfil de Negocio de Google y a tus historias destacadas de Instagram. Si alguien ve un precio en el texto de un Reel, el primer mensaje que recibes deja de ser “¿cuánto cuesta?” y pasa a ser “¿puedes el sábado?”.',
        },
        {
          kind: 'paragraph',
          text: 'Usa el mismo número en todas partes. Un rango que dice una cosa en el sitio y otra en Instagram crea la desconfianza que querías quitar.',
        },
        { kind: 'heading', text: '4. Graba un video de cómo cotizas' },
        {
          kind: 'paragraph',
          text: 'Filma un clip de dos minutos, con tu celular y sin guion, mostrando cómo armas una cotización: qué preguntas, qué mides, qué cambia el número. Súbelo en la misma página de tu rango y como Reel.',
        },
        {
          kind: 'paragraph',
          text: '**La gente confía más en un precio cuando vio cómo se armó.** Además te da algo que enviar la próxima vez que alguien pregunte “¿cuánto cuesta?” por mensaje directo. Si quieres más sobre poner la prueba junto a la decisión, mira [cómo las reseñas atrapadas en Google pueden estar junto a tu botón](/blog/reviews-stuck-on-google-dallas).',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Mostrar cómo se arma una cotización responde la pregunta detrás de “¿cuánto cuesta?”, que es “¿puedo confiar en este número?”.',
          src: callForPriceQuoteSteps,
          alt: 'Tres pequeños escalones redondeados que suben de izquierda a derecha, unidos por una fina línea naranja que termina en un punto brillante.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Tu métrica exacta es la tasa de conversión de visita al sitio a formulario enviado. Antes de cambiar nada, abre Google Analytics 4 y ve a Informes, luego Participación, luego Páginas y pantallas. Anota las visitas y los formularios enviados de la página que vas a cambiar en los últimos 30 días. (Primero asegúrate de que el envío del formulario esté marcado como evento clave.)',
        },
        {
          kind: 'paragraph',
          text: 'Vuelve a mirar a los 30 días. Lleva también una cuenta simple de cuántas consultas encajan dentro del rango que publicaste. **Si los envíos se mantienen pero sube la proporción de consultas serias, el rango está funcionando,** aunque baje el número total de mensajes.',
        },
        {
          kind: 'quote',
          text: 'Un precio escondido no protege tu margen. Solo le entrega el comprador al competidor que sí diga un número.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No publiques un número que no puedas cumplir. Si el rango dice de $X a $Y, la cotización tiene que caer dentro o debes explicar por qué. No copies el precio de un competidor; el tuyo depende de tus costos y de tu trabajo. Y no entierres el rango detrás de un formulario que dice “recibe precios”. Es el mismo precio escondido con un paso extra.',
        },
        {
          kind: 'paragraph',
          text: 'Tampoco inventes precios de “oferta” para parecer más barato. Se recuerdan la primera vez que el número real aparece en la factura.',
        },
        {
          kind: 'paragraph',
          text: 'Si haces los cuatro pasos y las consultas igual no se vuelven trabajos, el problema probablemente es más profundo que el precio: la oferta, la página o el camino hasta el botón. El [Growth Score](/growth-score) gratuito toma cuatro minutos y te muestra dónde se escapa tu sitio. Y el [Diagnóstico](/diagnostic) es una revisión humana de siete días de tu sitio y tu perfil que te dice exactamente qué arreglar primero.',
        },
      ],
    },
  },
  {
    slug: { en: 'local-services-ads-performance-max-dallas', es: 'anuncios-servicios-locales-performance-max-dallas' },
    title: {
      en: 'Google is moving Local Services Ads into Performance Max — what Dallas contractors should do first',
      es: 'Google mueve los Anuncios de Servicios Locales a Performance Max — lo que debe hacer primero un contratista de Dallas',
    },
    excerpt: {
      en: 'Local Services Ads are becoming a Performance Max campaign type inside Google Ads. For Dallas–Fort Worth contractors, the lever that matters is no longer keywords. It is telling Google which leads became real jobs.',
      es: 'Los Anuncios de Servicios Locales se están convirtiendo en un tipo de campaña Performance Max dentro de Google Ads. Para un contratista de Dallas–Fort Worth, lo que importa ya no son las palabras clave, sino decirle a Google qué leads se volvieron trabajos reales.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-10-13',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: lsaPmaxCover,
    coverAlt: {
      en: 'A wide funnel of pale dots narrowing toward a single bright orange point, with a thin line feeding that point back to the start of the funnel.',
      es: 'Un embudo ancho de puntos pálidos que se estrecha hacia un solo punto naranja brillante, con una línea fina que devuelve ese punto al inicio del embudo.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Dallas Local Services Ads Are Moving to PMax | Astratta',
      es: 'Anuncios Locales de Google pasan a PMax en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Google is moving Local Services Ads into Performance Max. Here is what Dallas contractors should connect this week so Google learns what a real job looks like.',
      es: 'Google mueve los Anuncios de Servicios Locales a Performance Max. Qué conectar en Dallas para que Google aprenda qué es un trabajo real, no una llamada.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Google is moving Local Services Ads into Google Ads as a specialized Performance Max campaign type. It began with a small group of U.S. advertisers in August 2026 and plans to move other accounts in phases through 2027. If you run Google Ads for a contractor business in Dallas, this will reach your account at some point.',
        },
        {
          kind: 'paragraph',
          text: 'According to Search Engine Journal’s coverage, these campaigns stay on Search and Maps, stay keywordless, and keep charging per valid lead (calls, messages, bookings) instead of per click. The separate Local Services dashboard goes away, and bidding, budgets and reporting move inside Google Ads.',
        },
        { kind: 'heading', text: 'Why this matters in Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'Most advice this month says to “optimize your keywords.” For this campaign type that advice has nothing to grab: there are no keywords to optimize. Google’s system decides when and where you appear, and it learns from whatever signal you give it.',
        },
        {
          kind: 'paragraph',
          text: '**When the system has no keywords to steer, the one thing you still control is the definition of a good lead.** If Google only knows that the phone rang, it will find you more phone rings. It cannot know the caller wanted a job outside your service area, or was a price shopper who never booked.',
        },
        {
          kind: 'paragraph',
          text: 'That cost is sharper in DFW than in a small market. Plano, Frisco, Fort Worth and Arlington are different service areas with different job sizes. A lead is cheap to buy. A lead that turns into a signed job is the thing you are actually paying for, and only you know the difference.',
        },
        {
          kind: 'paragraph',
          text: 'The pay-per-lead model has a catch too. You are billed for valid leads, and “valid” is Google’s definition: a real person reaching you through the ad. It is not your definition. A homeowner asking for a free opinion on a job you never take can be a valid lead and a wasted one at the same time.',
        },
        { kind: 'heading', text: 'What to do this week' },
        {
          kind: 'paragraph',
          text: 'You do not need to rebuild your account. You need to give the system a better answer to one question: which leads were worth it? Here are four steps, in order.',
        },
        { kind: 'heading', text: '1. Write down what a real lead is' },
        {
          kind: 'paragraph',
          text: 'One sentence, in writing: “A real lead is someone inside our service area who asks about [your top service] and gets a quote from us.” Put it where whoever answers the phone can see it. **If your team cannot say what a good lead is, an algorithm cannot learn it.**',
        },
        { kind: 'heading', text: '2. Track what happened to every lead for two weeks' },
        {
          kind: 'paragraph',
          text: 'Keep one list, even a spreadsheet: date, how they reached you, whether you answered, whether a quote went out, whether it became a job, and the job value. Do not trust memory; the leads you forget are usually the ones that did not convert.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Google can count calls on its own. Only you can tell it which of them became jobs.',
          src: lsaPmaxRealJobSignal,
          alt: 'A line of pale dots on the left, with one dot glowing orange and a thin line carrying it back toward the start of the line.',
        },
        { kind: 'heading', text: '3. Send the outcome back to Google' },
        {
          kind: 'paragraph',
          text: 'Connect your CRM or customer list to your Google Ads account so booked jobs, not just clicks or calls, count as the result. How you do it depends on your tools and on what your account offers once it is migrated, so check Google’s Help Center for your campaign type. If you have no CRM yet, the spreadsheet from step 2 is a start.',
        },
        {
          kind: 'paragraph',
          text: 'If you are not sure your tracking is set up right, do not guess. Fixing it is part of what we build in [Systems](/systems), and a [Diagnostic](/diagnostic) will tell you whether it is broken.',
        },
        { kind: 'heading', text: '4. Fix the profile these campaigns read from' },
        {
          kind: 'paragraph',
          text: 'Because these campaigns use your Google Business Profile data, check it before the migration reaches you: service areas, categories, hours, phone number and photos. A wrong service area sends you leads from places you do not work. Our post on [an outdated Google profile](/blog/outdated-google-profile-dfw) walks through the same checks.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'The cleaner the profile, the less budget the system spends on leads you would have turned down.',
          src: lsaPmaxLeadFilter,
          alt: 'Pale dots passing through a narrow gate, where only the ones that line up with a thin orange line come out the other side.',
        },
        { kind: 'heading', text: 'How to measure it' },
        {
          kind: 'paragraph',
          text: 'Your exact metric is cost per booked job, not cost per lead. Divide what you spent on Google ads in the last 60 days by the jobs you can trace to them. Write that number down before the migration, and compare it 30 days after. A rising cost per lead with a flat or falling cost per booked job is fine. The reverse is the warning.',
        },
        {
          kind: 'paragraph',
          text: 'Also answer faster. A lead you reach in minutes is worth more than the same lead reached tomorrow, and we wrote about [what missed calls cost a DFW contractor](/blog/missed-calls-lost-jobs-dfw). It applies to every channel, not only ads.',
        },
        {
          kind: 'quote',
          text: 'When Google stops asking for keywords, the only thing it still needs from you is proof of which leads were worth having.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Ignore the keyword lists. They no longer steer this campaign type, and the hours spent on them are better spent on step 3. Ignore any agency dashboard that celebrates “more leads” without a single booked job next to it.',
        },
        {
          kind: 'paragraph',
          text: 'And do not pause everything out of fear. The rollout is phased through 2027, so you have time to prepare. Waiting until your account switches to find out your tracking is broken is the expensive way to learn it. Winning here means fewer, better leads, answered fast. Go back over the leads you turned down in recent weeks and note why, because those notes are the first draft of your definition in step 1. If you run a home improvement business, our [home improvement page](/industries/home-improvement) shows how we think about the rest of the funnel.',
        },
        {
          kind: 'paragraph',
          text: 'Not sure where your leads actually leak? The free [Growth Score](/growth-score) takes 12 questions and four minutes. For a human review of your site, your profile and your lead tracking in seven days, start with the [Diagnostic](/diagnostic).',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Google está moviendo los Anuncios de Servicios Locales a Google Ads como un tipo especializado de campaña Performance Max. Empezó con un grupo pequeño de anunciantes en EE. UU. en agosto de 2026 y planea pasar el resto de las cuentas por fases hasta 2027. Si manejas Google Ads para un negocio de contratistas en Dallas, tarde o temprano esto llega a tu cuenta.',
        },
        {
          kind: 'paragraph',
          text: 'Según la cobertura de Search Engine Journal, estas campañas se quedan en Búsqueda y Maps, siguen sin palabras clave y siguen cobrando por lead válido (llamadas, mensajes, citas) y no por clic. El panel separado de Servicios Locales desaparece, y las ofertas, el presupuesto y los reportes pasan a vivir dentro de Google Ads.',
        },
        { kind: 'heading', text: 'Por qué importa en Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'Casi todo el consejo de este mes dice “optimiza tus palabras clave”. En este tipo de campaña ese consejo no tiene de dónde agarrarse: no hay palabras clave que optimizar. El sistema de Google decide cuándo y dónde apareces, y aprende de la señal que tú le des.',
        },
        {
          kind: 'paragraph',
          text: '**Cuando el sistema no tiene palabras clave que orientar, lo único que sigues controlando es la definición de un buen lead.** Si Google solo sabe que sonó el teléfono, te va a conseguir más teléfonos sonando. No puede saber que quien llamó quería un trabajo fuera de tu zona, o que solo estaba comparando precios y nunca agendó.',
        },
        {
          kind: 'paragraph',
          text: 'Ese costo se nota más en DFW que en un mercado pequeño. Plano, Frisco, Fort Worth y Arlington son zonas de servicio distintas, con trabajos de tamaños distintos. Comprar un lead es barato. Lo que de verdad pagas es el lead que termina en un trabajo firmado, y solo tú sabes la diferencia.',
        },
        {
          kind: 'paragraph',
          text: 'El modelo de pago por lead también tiene su trampa. Te cobran por leads válidos, y “válido” es la definición de Google: una persona real que te contacta por el anuncio. No es la tuya. Un dueño de casa que pide una opinión gratis sobre un trabajo que tú nunca tomas puede ser un lead válido y un lead perdido al mismo tiempo.',
        },
        { kind: 'heading', text: 'Qué hacer esta semana' },
        {
          kind: 'paragraph',
          text: 'No necesitas rehacer tu cuenta. Necesitas darle al sistema una mejor respuesta a una sola pregunta: ¿qué leads valieron la pena? Son cuatro pasos, en este orden.',
        },
        { kind: 'heading', text: '1. Escribe qué es un lead real' },
        {
          kind: 'paragraph',
          text: 'Una frase, por escrito: “Un lead real es alguien dentro de nuestra zona de servicio que pregunta por [tu servicio principal] y recibe una cotización nuestra”. Ponla donde la vea quien contesta el teléfono. **Si tu equipo no sabe decir qué es un buen lead, un algoritmo no puede aprenderlo.**',
        },
        { kind: 'heading', text: '2. Anota qué pasó con cada lead durante dos semanas' },
        {
          kind: 'paragraph',
          text: 'Lleva una sola lista, aunque sea una hoja de cálculo: fecha, cómo te contactaron, si contestaste, si salió una cotización, si se volvió trabajo y cuánto valió. No confíes en la memoria; los leads que se te olvidan suelen ser justo los que no cerraron.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Google puede contar llamadas por sí solo. Solo tú puedes decirle cuáles de ellas se volvieron trabajos.',
          src: lsaPmaxRealJobSignal,
          alt: 'Una fila de puntos pálidos a la izquierda, con uno que brilla en naranja y una línea fina que lo lleva de vuelta hacia el inicio de la fila.',
        },
        { kind: 'heading', text: '3. Devuélvele el resultado a Google' },
        {
          kind: 'paragraph',
          text: 'Conecta tu CRM o tu lista de clientes a tu cuenta de Google Ads para que cuenten como resultado los trabajos agendados, no solo los clics o las llamadas. Cómo se hace depende de tus herramientas y de lo que ofrezca tu cuenta una vez migrada, así que revisa el Centro de Ayuda de Google para tu tipo de campaña. Si todavía no tienes CRM, la hoja del paso 2 es un comienzo.',
        },
        {
          kind: 'paragraph',
          text: 'Si no estás seguro de que tu medición esté bien configurada, no adivines. Arreglarla es parte de lo que construimos en [Systems](/systems), y un [Diagnóstico](/diagnostic) te dice si está rota.',
        },
        { kind: 'heading', text: '4. Arregla el perfil del que leen estas campañas' },
        {
          kind: 'paragraph',
          text: 'Como estas campañas usan los datos de tu Perfil de Negocio de Google, revísalo antes de que la migración te llegue: zonas de servicio, categorías, horario, teléfono y fotos. Una zona de servicio equivocada te manda leads de lugares donde no trabajas. Nuestro artículo sobre [un perfil de Google desactualizado](/blog/outdated-google-profile-dfw) repasa las mismas revisiones.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Mientras más limpio el perfil, menos presupuesto gasta el sistema en leads que tú habrías rechazado.',
          src: lsaPmaxLeadFilter,
          alt: 'Puntos pálidos que pasan por una puerta estrecha, donde solo salen del otro lado los que coinciden con una fina línea naranja.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Tu métrica exacta es el costo por trabajo agendado, no el costo por lead. Divide lo que gastaste en anuncios de Google en los últimos 60 días entre los trabajos que puedes rastrear hasta ellos. Anota ese número antes de la migración y compáralo 30 días después. Que suba el costo por lead mientras el costo por trabajo agendado se mantiene o baja está bien. Lo contrario es la alarma.',
        },
        {
          kind: 'paragraph',
          text: 'Contesta también más rápido. Un lead al que llegas en minutos vale más que el mismo lead al día siguiente, y ya escribimos sobre [lo que cuestan las llamadas perdidas a un contratista de DFW](/blog/missed-calls-lost-jobs-dfw). Aplica a todos los canales, no solo a los anuncios.',
        },
        {
          kind: 'quote',
          text: 'Cuando Google deja de pedirte palabras clave, lo único que todavía necesita de ti es la prueba de qué leads valían la pena.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'Ignora las listas de palabras clave. Ya no orientan este tipo de campaña, y esas horas rinden más en el paso 3. Ignora cualquier panel de agencia que celebre “más leads” sin un solo trabajo agendado al lado.',
        },
        {
          kind: 'paragraph',
          text: 'Y no pauses todo por miedo. El despliegue es por fases hasta 2027, así que tienes tiempo de prepararte. Esperar a que tu cuenta cambie para descubrir que tu medición está rota es la forma cara de enterarse. Ganar aquí significa menos leads, pero mejores y atendidos rápido. Repasa los leads que rechazaste en las últimas semanas y anota por qué, porque esas notas son el primer borrador de tu definición del paso 1. Si tienes un negocio de remodelación, nuestra [página de remodelación](/industries/home-improvement) muestra cómo pensamos el resto del embudo.',
        },
        {
          kind: 'paragraph',
          text: '¿No sabes por dónde se te escapan los leads? El [Growth Score](/growth-score) gratuito son 12 preguntas y cuatro minutos. Para una revisión humana de tu sitio, tu perfil y tu seguimiento de leads en siete días, empieza con el [Diagnóstico](/diagnostic).',
        },
      ],
    },
  },
  {
    slug: { en: 'link-in-bio-no-inquiries-dallas', es: 'enlace-en-bio-sin-consultas-dallas' },
    title: {
      en: 'Lots of views, zero messages? Check the link in your bio (Dallas business owners)',
      es: '¿Muchas vistas y cero mensajes? Revisa el enlace de tu bio (dueños de negocios en Dallas)',
    },
    excerpt: {
      en: 'If people watch your posts but never contact you, the cause is often not your content. In Dallas–Fort Worth we keep finding a missing or broken link in the bio.',
      es: 'Si la gente ve tus posts pero nunca te contacta, la causa muchas veces no es tu contenido. En Dallas–Fort Worth seguimos encontrando un enlace roto o ausente en la bio.',
    },
    category: 'web-conversion',
    publishedAt: '2026-10-15',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'clarity',
    coverImage: linkBioCover,
    coverAlt: {
      en: 'A stream of pale dots flowing toward a single open doorway outlined in orange, with a closed grey door standing unused beside it.',
      es: 'Un flujo de puntos pálidos que avanza hacia una sola puerta abierta con contorno naranja, con una puerta gris cerrada sin usar a su lado.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Dallas Link in Bio: Why Views Don’t Become Leads | Astratta',
      es: 'Enlace en la bio en Dallas: vistas sin leads | Astratta',
    },
    metaDescription: {
      en: 'Views but no messages? In Dallas–Fort Worth, a missing or broken link in your bio is often the leak. Four steps to fix it today and how to measure the result.',
      es: '¿Vistas pero sin mensajes? En Dallas–Fort Worth, un enlace roto o ausente en tu bio suele ser la fuga. Cuatro pasos para arreglarlo hoy y medir el resultado.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Your Instagram gets views, your TikTok gets plays, and your phone stays quiet. If you run a business in Dallas–Fort Worth, you have probably said some version of this: “People watch my posts, but nobody contacts me or books. I don’t know where they go.” In four of the DFW businesses we have audited, the answer was the same, and it had nothing to do with the content.',
        },
        {
          kind: 'heading',
          text: 'What is actually going wrong',
        },
        {
          kind: 'paragraph',
          text: 'In those four audits, the link in the bio was missing, or it pointed to a page that returned a 404 error. The posts did their job and got attention. Then the interested person tapped your profile, looked for the next step, and found nothing to tap.',
        },
        {
          kind: 'paragraph',
          text: '**A post can only create interest; the bio link is the only door out of the app, and a missing or broken door ends the journey.** Most owners blame the content or the algorithm, because the broken link never shows up as a problem. It just looks like silence.',
        },
        {
          kind: 'paragraph',
          text: 'The second cause is the same gap in other clothes: no clear call to action. Even with a working link, people do not know what to do with it unless the post tells them. “Link in bio” without a reason is easy to scroll past.',
        },
        {
          kind: 'paragraph',
          text: 'It also hides well. Your follower count looks fine, your views look fine, and nobody on your team ever taps the link from a stranger’s phone. The broken door can sit there for months while you keep paying for photos, filming time and posting hours that lead nowhere. Check it today, before you change anything else.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'A view is only interest. Without a working link, interest has nowhere to go.',
          src: linkBioDeadEnd,
          alt: 'A line of pale dots rising from the left and stopping at a closed grey bar, with one orange dot waiting in front of it.',
        },
        {
          kind: 'heading',
          text: 'The fix, in four steps you can do today',
        },
        {
          kind: 'heading',
          text: '1. Choose one place you want people to land',
        },
        {
          kind: 'paragraph',
          text: 'Pick the single action that is worth most to you: a WhatsApp chat, a booking page, a quote form, or a phone call. If you have no website page ready, a direct WhatsApp chat link works as a start, and a basic link-tree page is the fallback. **One clear destination beats five options, because every extra choice is another reason to leave.**',
        },
        {
          kind: 'paragraph',
          text: 'A few examples. A restaurant can send people to a WhatsApp chat for catering and large orders. A home improvement company can send them to a short quote form. A salon or service business can send them to a booking page. The right answer is the one your best customers would find easiest, not the one that looks most impressive.',
        },
        {
          kind: 'heading',
          text: '2. Put that link in every bio',
        },
        {
          kind: 'paragraph',
          text: 'Paste it into the “Website” field on Instagram and TikTok. Instagram also lets you add more than one link, but put the main one first. Where the platform asks for a business account to show the link or the contact buttons, switch to one. It takes a minute in settings.',
        },
        {
          kind: 'heading',
          text: '3. Test it like a customer would',
        },
        {
          kind: 'paragraph',
          text: 'Pick up your phone, close the app, and open your own profile as a stranger would. Tap the link. Does it open? Does it load in a few seconds? Can you tell what to do next without zooming or guessing? Do this again once a month, because links break quietly when a site is rebuilt or a domain changes.',
        },
        {
          kind: 'heading',
          text: '4. Give every post a reason to tap',
        },
        {
          kind: 'paragraph',
          text: 'End each caption, and say in each video, one specific next step: “Tap the link in our bio to get a quote,” or “Message us on WhatsApp to book Saturday.” Tell people what they get, not just where to click. Our post on [how social search is changing what Dallas customers look for](/blog/social-search-demand-dallas) explains why a clear next step matters more every month.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'One clear destination beats five options: every extra choice is another reason to leave.',
          src: linkBioOnePath,
          alt: 'Many pale dots gathering into a single orange line that runs straight through an open doorway.',
        },
        {
          kind: 'heading',
          text: 'How to measure it',
        },
        {
          kind: 'paragraph',
          text: 'The exact metric is clicks on your bio link. You see it in Instagram Insights under profile activity (Meta renames the labels now and then, so look for taps on your website or link) and in the TikTok analytics for your profile. Write down the number for the last 30 days before you change anything.',
        },
        {
          kind: 'paragraph',
          text: 'Then go one step further and add a tracking tag to your link, such as ?utm_source=instagram&utm_medium=bio at the end of the web address. In Google Analytics 4, under the acquisition reports, you will see how many of those visits turned into messages, calls or bookings. Clicks tell you people found the door. Conversions tell you the room behind it works.',
        },
        {
          kind: 'paragraph',
          text: 'Give it two to four weeks. If link clicks rise but nobody contacts you, the problem has moved from the door to the room, which means the page itself needs work. That is when a [Foundation](/foundation) page built to convert pays off.',
        },
        {
          kind: 'quote',
          text: 'If people can see you but cannot find the next step, your content is not the problem; your doorway is.',
        },
        {
          kind: 'heading',
          text: 'What not to do',
        },
        {
          kind: 'paragraph',
          text: 'Do not post more content to fix this. Doubling your posts while the link is broken just sends more people to the same dead end. Do not bury the link under five others, and do not point it at your homepage when you are promoting one specific thing. Send people to the page that matches what the post said.',
        },
        {
          kind: 'paragraph',
          text: 'Do not trust that it works because it worked once. Do not skip the phone test, and do not guess at results from views alone. Views are the most flattering number you have, and the least useful. For a restaurant or a service business, a single working link with a clear call to action is often the highest-return change of the month. See how we think about [restaurant marketing](/industries/restaurants) for the rest of the picture.',
        },
        {
          kind: 'paragraph',
          text: 'Want to know whether your link is the leak, or something further down? The free [Growth Score](/growth-score) takes 12 questions and four minutes. For a human review of your profiles, your site and your path from post to message in seven days, start with the [Diagnostic](/diagnostic).',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Tu Instagram suma vistas, tu TikTok suma reproducciones, y tu teléfono sigue callado. Si tienes un negocio en Dallas–Fort Worth, seguramente has dicho algo así: “La gente ve mis posts, pero nadie me contacta ni agenda. No sé a dónde se van”. En cuatro de los negocios de DFW que hemos auditado, la respuesta fue la misma, y no tenía nada que ver con el contenido.',
        },
        {
          kind: 'heading',
          text: 'Qué está fallando de verdad',
        },
        {
          kind: 'paragraph',
          text: 'En esas cuatro auditorías, el enlace de la biografía no existía o llevaba a una página con error 404. Las publicaciones cumplieron: llamaron la atención. Pero la persona interesada entró a tu perfil, buscó el siguiente paso y no encontró nada que tocar.',
        },
        {
          kind: 'paragraph',
          text: '**Un post solo puede despertar interés; el enlace de la bio es la única puerta para salir de la app, y una puerta rota o ausente termina el recorrido.** La mayoría culpa al contenido o al algoritmo, porque un enlace roto nunca aparece como problema. Solo se ve como silencio.',
        },
        {
          kind: 'paragraph',
          text: 'La segunda causa es el mismo hueco con otra cara: no hay un llamado a la acción claro. Aun con un enlace que funciona, la gente no sabe qué hacer con él si la publicación no se lo dice. Un “link en la bio” sin motivo es fácil de ignorar.',
        },
        {
          kind: 'paragraph',
          text: 'Además, se esconde bien. Tus seguidores se ven bien, tus vistas se ven bien, y nadie de tu equipo toca el enlace desde el celular de un desconocido. La puerta rota puede quedarse así por meses mientras sigues pagando fotos, tiempo de grabación y horas de publicación que no llevan a ningún lado. Revísalo hoy, antes de cambiar cualquier otra cosa.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Una vista es solo interés. Sin un enlace que funcione, el interés no tiene a dónde ir.',
          src: linkBioDeadEnd,
          alt: 'Una fila de puntos pálidos que sube desde la izquierda y se detiene ante una barra gris cerrada, con un punto naranja esperando delante.',
        },
        {
          kind: 'heading',
          text: 'El arreglo, en cuatro pasos que puedes hacer hoy',
        },
        {
          kind: 'heading',
          text: '1. Elige un solo lugar al que quieres llevar a la gente',
        },
        {
          kind: 'paragraph',
          text: 'Escoge la acción que más vale para ti: un chat de WhatsApp, una página de reservas, un formulario de cotización o una llamada. Si no tienes una página lista en tu sitio, un enlace directo a un chat de WhatsApp sirve para empezar, y una página básica de enlaces es el plan B. **Un destino claro le gana a cinco opciones, porque cada opción extra es otra razón para irse.**',
        },
        {
          kind: 'paragraph',
          text: 'Algunos ejemplos. Un restaurante puede mandar a la gente a un chat de WhatsApp para catering y pedidos grandes. Una empresa de remodelación puede mandarla a un formulario corto de cotización. Un salón o negocio de servicios puede mandarla a una página de reservas. La respuesta correcta es la que a tus mejores clientes les resulte más fácil, no la que se vea más impresionante.',
        },
        {
          kind: 'heading',
          text: '2. Pon ese enlace en todas tus biografías',
        },
        {
          kind: 'paragraph',
          text: 'Pégalo en el campo “Sitio web” de Instagram y de TikTok. Instagram también te deja añadir más de un enlace, pero pon el principal primero. Donde la plataforma pida una cuenta de empresa para mostrar el enlace o los botones de contacto, cámbiate a una. En los ajustes toma un minuto.',
        },
        {
          kind: 'heading',
          text: '3. Pruébalo como lo haría un cliente',
        },
        {
          kind: 'paragraph',
          text: 'Toma tu celular, cierra la app y abre tu propio perfil como lo haría un desconocido. Toca el enlace. ¿Abre? ¿Carga en pocos segundos? ¿Se entiende qué hacer después sin hacer zoom ni adivinar? Repite la prueba una vez al mes, porque los enlaces se rompen en silencio cuando se rehace un sitio o cambia un dominio.',
        },
        {
          kind: 'heading',
          text: '4. Dale a cada post un motivo para tocar',
        },
        {
          kind: 'paragraph',
          text: 'Cierra cada texto, y dilo en cada video, con un paso concreto: “Toca el enlace de nuestra bio para pedir tu cotización” o “Escríbenos por WhatsApp para agendar el sábado”. Dile a la gente qué recibe, no solo dónde hacer clic. Nuestro artículo sobre [cómo las redes sociales están cambiando lo que buscan los clientes de Dallas](/blog/social-search-demand-dallas) explica por qué un paso claro importa más cada mes.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Un destino claro le gana a cinco opciones: cada opción extra es otra razón para irse.',
          src: linkBioOnePath,
          alt: 'Muchos puntos pálidos que se reúnen en una sola línea naranja que atraviesa una puerta abierta.',
        },
        {
          kind: 'heading',
          text: 'Cómo se mide',
        },
        {
          kind: 'paragraph',
          text: 'La métrica exacta son los clics en el enlace de tu bio. La ves en los Insights de Instagram, en la actividad del perfil (Meta cambia los nombres de vez en cuando, así que busca los toques en tu sitio web o enlace), y en las analíticas de tu perfil en TikTok. Anota el número de los últimos 30 días antes de cambiar nada.',
        },
        {
          kind: 'paragraph',
          text: 'Después da un paso más y añade una etiqueta de seguimiento a tu enlace, como ?utm_source=instagram&utm_medium=bio al final de la dirección. En Google Analytics 4, dentro de los informes de adquisición, verás cuántas de esas visitas se volvieron mensajes, llamadas o citas. Los clics te dicen que la gente encontró la puerta. Las conversiones te dicen que el cuarto de atrás funciona.',
        },
        {
          kind: 'paragraph',
          text: 'Dale de dos a cuatro semanas. Si los clics suben pero nadie te contacta, el problema pasó de la puerta al cuarto, es decir, la página en sí necesita trabajo. Ahí es cuando una página de [Foundation](/foundation) hecha para convertir se paga sola.',
        },
        {
          kind: 'quote',
          text: 'Si la gente te ve pero no encuentra el siguiente paso, el problema no es tu contenido; es tu puerta.',
        },
        {
          kind: 'heading',
          text: 'Qué NO hacer',
        },
        {
          kind: 'paragraph',
          text: 'No publiques más contenido para arreglar esto. Duplicar los posts con el enlace roto solo manda más gente al mismo callejón sin salida. No entierres el enlace debajo de otros cinco, y no lo apuntes a tu página de inicio cuando estás promoviendo una sola cosa. Manda a la gente a la página que coincide con lo que dijo el post.',
        },
        {
          kind: 'paragraph',
          text: 'No asumas que funciona porque funcionó una vez. No te saltes la prueba con el celular, y no adivines resultados solo con las vistas. Las vistas son el número más halagador que tienes y el menos útil. Para un restaurante o un negocio de servicios, un solo enlace que funcione con un llamado a la acción claro suele ser el cambio de mayor retorno del mes. Mira cómo pensamos el [marketing para restaurantes](/industries/restaurants) para ver el resto del cuadro.',
        },
        {
          kind: 'paragraph',
          text: '¿Quieres saber si el enlace es la fuga, o si es algo más abajo? El [Growth Score](/growth-score) gratuito son 12 preguntas y cuatro minutos. Para una revisión humana de tus perfiles, tu sitio y tu camino del post al mensaje en siete días, empieza con el [Diagnóstico](/diagnostic).',
        },
      ],
    },
  },
  {
    slug: { en: 'pmax-video-auto-resize-dallas', es: 'video-performance-max-formatos-automaticos-dallas' },
    title: {
      en: 'Google now resizes your Performance Max videos for you: what Dallas business owners should check first',
      es: 'Google ahora adapta solo tus videos de Performance Max: lo que debe revisar primero un negocio de Dallas',
    },
    excerpt: {
      en: 'Google is using generative AI to fill in missing video formats in Performance Max. For a Dallas–Fort Worth business with one phone-shot video, the win is reach. The risk is a crop you never approved.',
      es: 'Google usa IA generativa para crear los formatos de video que faltan en Performance Max. Para un negocio de Dallas–Fort Worth con un solo video grabado en el celular, la ventaja es el alcance. El riesgo es un recorte que nunca aprobaste.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-10-20',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: pmaxVideoCover,
    coverAlt: {
      en: 'One tall orange rectangle at the center, with a wide pale frame and a square pale frame growing out of it, all sharing the same bright core.',
      es: 'Un rectángulo naranja alto al centro, del que salen un marco pálido ancho y uno cuadrado, todos con el mismo núcleo brillante.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Dallas Performance Max Video: Google Resizes Ads | Astratta',
      es: 'Video de Performance Max en Dallas: IA lo adapta | Astratta',
    },
    metaDescription: {
      en: 'Google now resizes Performance Max videos with AI. What a Dallas business should check this week so the new vertical and square cuts still look like your brand.',
      es: 'Google ahora adapta con IA tus videos de Performance Max. Qué debes revisar esta semana en Dallas para que los nuevos cortes sigan viéndose como tu marca.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'If you run ads for a Dallas business, Google just changed what happens to the one video you uploaded. According to Search Engine Land, Google is using generative AI to fill in the missing video formats in Performance Max campaigns. Upload a horizontal clip, and Google can build the vertical or square versions itself, so the ad can show up in placements that need a different shape.',
        },
        {
          kind: 'paragraph',
          text: 'This builds on earlier Performance Max video enhancements that already reformatted clips. Reports describe an opt-out through your Google account team or a form, and Search Engine Land advises brands to review visual consistency, product accuracy and brand guidelines. Timing and details differ between reports, so treat your own account as the source of truth, not any date you read online.',
        },
        {
          kind: 'heading',
          text: 'Why this matters in Dallas–Fort Worth',
        },
        {
          kind: 'paragraph',
          text: 'Most DFW owners we talk to do not have a video team. They have one clip from a phone, a contractor’s walkthrough, a restaurant’s kitchen shot or a med spa’s treatment room. Paying an editor for three separate cuts used to be the reason many of those ads never ran in vertical placements at all.',
        },
        {
          kind: 'paragraph',
          text: 'Now Google will make those cuts for you, at no editing cost. That is real value for a small budget. **The risk is not that Google resizes your video; it is that Google decides how your business looks inside a frame you never approved.**',
        },
        {
          kind: 'paragraph',
          text: 'A crop can cut off a phone number, hide a price, slice through a logo or center the wrong thing. On a small account, one bad cut can run for weeks before anyone looks at it, because nobody opens the vertical preview of an ad they believe is finished.',
        },
        {
          kind: 'paragraph',
          text: 'Think about a Dallas roofing company whose video ends on a phone number, or a restaurant whose video ends on an ordering link. If the vertical cut trims the last two seconds, the video still plays and the ad still gets spend, but the one thing that turns a viewer into a call is gone. Nothing alerts you, because the ad is not broken, only less useful.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'One master video can travel far. Only if the part that sells survives every frame.',
          src: pmaxVideoMaster,
          alt: 'A single bright orange core held at the center of a tall frame, a wide frame and a square frame at the same time.',
        },
        {
          kind: 'heading',
          text: 'What to do this week',
        },
        {
          kind: 'heading',
          text: '1. Find out whether it is on for your account',
        },
        {
          kind: 'paragraph',
          text: 'Open your Performance Max campaign and look at the video settings in the asset group. If an agency or freelancer runs your ads, send one message: “Are Google’s automatic video enhancements on for our account, and who approved them?” **If nobody can answer, assume it is on and act as if it is.**',
        },
        {
          kind: 'heading',
          text: '2. Look at every version Google made',
        },
        {
          kind: 'paragraph',
          text: 'Use the asset preview to watch the vertical and square versions on a phone-sized screen. Check four things: is the logo whole, is the phone number or offer readable, is the face or the product in frame, and does any text get cut at the edges? **Judge each version the way a stranger scrolling past would, in two seconds.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'The preview check takes five minutes. A bad crop running for a month costs far more.',
          src: pmaxVideoFrameCheck,
          alt: 'Three pale frames of different shapes laid side by side, with a small orange mark moving from frame to frame as if being inspected.',
        },
        {
          kind: 'heading',
          text: '3. Keep what works, replace what does not',
        },
        {
          kind: 'paragraph',
          text: 'If a generated version looks good, leave it. If one cuts a price, a phone number or a line you are required to show, upload your own version for that shape, or opt out for that video. **A video that looks wrong in one format is worse than no video in that format.** Do not delete the whole campaign over one bad crop.',
        },
        {
          kind: 'paragraph',
          text: 'Write down what you decided and the date. Google keeps changing these defaults, and in three months nobody will remember whether the vertical cut was approved or simply never checked. A single line in a shared note is enough. Look again whenever you upload a new video, because each new clip gets its own set of generated versions.',
        },
        {
          kind: 'heading',
          text: '4. Shoot your next video with the crop in mind',
        },
        {
          kind: 'paragraph',
          text: 'Keep the subject in the middle of the frame, keep text away from the edges, and say the offer out loud instead of relying on a caption. **A video built around its center survives any shape Google puts it in.** That one habit costs nothing and makes every future resize safer.',
        },
        {
          kind: 'paragraph',
          text: 'If you can only do one thing while you are filming, record a clean ten-second version where the offer and the next step are spoken, with the speaker in the middle of the frame. Spoken words survive a crop. A caption at the bottom of the screen does not.',
        },
        {
          kind: 'quote',
          text: 'Google can reshape your video for free. It cannot know which part of it is your business.',
        },
        {
          kind: 'heading',
          text: 'What to ignore',
        },
        {
          kind: 'paragraph',
          text: '**Ignore the pitch that you now need three separate video productions per campaign.** For a local budget, a good master clip and a five-minute preview check will get you most of the way. Pay for extra cuts only if you see a real problem in the preview.',
        },
        {
          kind: 'paragraph',
          text: 'The same goes for anyone who tells you this improves your results by itself. More formats mean more places your ad can appear. They do not mean more jobs. The only number that settles it is how many real, booked jobs came from the campaign, and that comes from your tracking, not from the video settings.',
        },
        {
          kind: 'paragraph',
          text: 'Ignore, too, the idea that automatic resizing fixes weak creative. A confusing video in one shape becomes a confusing video in three shapes. And if your lead tracking is broken, no format change will help, because Google still cannot learn which clicks became jobs. We covered that in our post on [Local Services Ads moving into Performance Max](/blog/local-services-ads-performance-max-dallas).',
        },
        {
          kind: 'paragraph',
          text: 'If you are not running Performance Max today, this is not a reason to start. Fix your site and your follow-up first, because video reach only helps when the page behind it converts. Our [Systems](/systems) page shows how we connect ads, tracking and follow-up.',
        },
        {
          kind: 'paragraph',
          text: 'Not sure where your marketing leaks? The free [Growth Score](/growth-score) is 12 questions and four minutes. For a human review of your site, your profiles and your lead path in seven days, start with the [Diagnostic](/diagnostic).',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Si pautas anuncios para un negocio en Dallas, Google acaba de cambiar lo que pasa con el único video que subiste. Según Search Engine Land, Google usa IA generativa para crear los formatos de video que faltan en las campañas de Performance Max. Subes un clip horizontal, y Google puede armar solo las versiones vertical o cuadrada, para que el anuncio aparezca en lugares que piden otra forma.',
        },
        {
          kind: 'paragraph',
          text: 'Esto se apoya en mejoras de video anteriores de Performance Max que ya reformateaban clips. Los reportes mencionan una salida opcional (opt-out) a través de tu contacto en Google o de un formulario, y Search Engine Land recomienda a las marcas revisar la coherencia visual, la exactitud del producto y las pautas de marca. Las fechas y los detalles cambian de un reporte a otro, así que toma tu propia cuenta como fuente de verdad, no una fecha leída en internet.',
        },
        {
          kind: 'heading',
          text: 'Por qué importa en Dallas–Fort Worth',
        },
        {
          kind: 'paragraph',
          text: 'La mayoría de los dueños de DFW con los que hablamos no tienen equipo de video. Tienen un clip del celular, el recorrido de un contratista, la cocina de un restaurante o la cabina de tratamiento de un med spa. Pagarle a un editor tres cortes distintos era la razón por la que muchos de esos anuncios nunca salían en formatos verticales.',
        },
        {
          kind: 'paragraph',
          text: 'Ahora Google hace esos cortes por ti, sin costo de edición. Eso vale mucho con un presupuesto chico. **El riesgo no es que Google cambie el tamaño de tu video; es que decida cómo se ve tu negocio dentro de un cuadro que nunca aprobaste.**',
        },
        {
          kind: 'paragraph',
          text: 'Un recorte puede cortar un teléfono, esconder un precio, partir un logo o centrar lo que no era. En una cuenta pequeña, un mal corte puede correr semanas sin que nadie lo vea, porque nadie abre la vista vertical de un anuncio que da por terminado.',
        },
        {
          kind: 'paragraph',
          text: 'Piensa en una empresa de techos de Dallas cuyo video termina con un número de teléfono, o en un restaurante cuyo video termina con un enlace para pedir. Si el corte vertical se come los últimos dos segundos, el video igual se reproduce y el anuncio igual gasta, pero desaparece lo único que convierte a un espectador en una llamada. Nada te avisa, porque el anuncio no está roto, solo rinde menos.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Un video maestro puede llegar lejos. Siempre que lo que vende sobreviva en cada cuadro.',
          src: pmaxVideoMaster,
          alt: 'Un solo núcleo naranja brillante sostenido al centro de un marco alto, uno ancho y uno cuadrado a la vez.',
        },
        {
          kind: 'heading',
          text: 'Qué hacer esta semana',
        },
        {
          kind: 'heading',
          text: '1. Averigua si está activo en tu cuenta',
        },
        {
          kind: 'paragraph',
          text: 'Abre tu campaña de Performance Max y mira la configuración de video en el grupo de recursos. Si te maneja los anuncios una agencia o un freelancer, mándale un solo mensaje: “¿Están activadas las mejoras automáticas de video de Google en nuestra cuenta y quién las aprobó?”. **Si nadie sabe contestar, da por hecho que están activas y actúa en consecuencia.**',
        },
        {
          kind: 'heading',
          text: '2. Mira cada versión que hizo Google',
        },
        {
          kind: 'paragraph',
          text: 'Usa la vista previa de recursos para ver las versiones vertical y cuadrada en una pantalla del tamaño de un celular. Revisa cuatro cosas: ¿el logo está completo?, ¿se lee el teléfono o la oferta?, ¿la cara o el producto quedan en cuadro? y ¿algún texto se corta en los bordes? **Juzga cada versión como lo haría un desconocido que pasa de largo, en dos segundos.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Revisar la vista previa toma cinco minutos. Un mal recorte corriendo un mes cuesta mucho más.',
          src: pmaxVideoFrameCheck,
          alt: 'Tres marcos pálidos de formas distintas, uno junto al otro, con una pequeña marca naranja que pasa de uno a otro como si los inspeccionara.',
        },
        {
          kind: 'heading',
          text: '3. Quédate con lo que funciona, reemplaza lo que no',
        },
        {
          kind: 'paragraph',
          text: 'Si una versión generada se ve bien, déjala. Si alguna corta un precio, un teléfono o una línea que estás obligado a mostrar, sube tu propia versión para esa forma, o sal del automático (opt-out) en ese video. **Un video que se ve mal en un formato es peor que no tener video en ese formato.** No borres toda la campaña por un recorte malo.',
        },
        {
          kind: 'paragraph',
          text: 'Anota qué decidiste y la fecha. Google sigue cambiando estos valores por defecto, y en tres meses nadie recordará si el corte vertical se aprobó o simplemente nunca se revisó. Una línea en una nota compartida basta. Vuelve a mirar cada vez que subas un video nuevo, porque cada clip nuevo trae su propio juego de versiones generadas.',
        },
        {
          kind: 'heading',
          text: '4. Graba tu próximo video pensando en el recorte',
        },
        {
          kind: 'paragraph',
          text: 'Deja lo importante en el centro del cuadro, aleja el texto de los bordes y di la oferta en voz alta en vez de depender de un letrero. **Un video armado alrededor de su centro sobrevive a cualquier forma en que Google lo ponga.** Ese hábito no cuesta nada y hace más seguro cada ajuste futuro.',
        },
        {
          kind: 'paragraph',
          text: 'Si solo puedes hacer una cosa mientras grabas, graba una versión limpia de diez segundos donde la oferta y el siguiente paso se digan en voz alta, con quien habla en el centro del cuadro. Las palabras habladas sobreviven a un recorte. Un letrero al pie de la pantalla, no.',
        },
        {
          kind: 'quote',
          text: 'Google puede cambiar la forma de tu video gratis. No puede saber cuál parte es tu negocio.',
        },
        {
          kind: 'heading',
          text: 'Qué ignorar',
        },
        {
          kind: 'paragraph',
          text: '**Ignora el discurso de que ahora necesitas tres producciones de video por campaña.** Con un presupuesto local, un buen clip maestro y cinco minutos de revisión te llevan casi todo el camino. Paga cortes extra solo si ves un problema real en la vista previa.',
        },
        {
          kind: 'paragraph',
          text: 'Lo mismo vale para quien te diga que esto mejora tus resultados por sí solo. Más formatos son más lugares donde puede aparecer tu anuncio. No son más trabajos. El único número que lo define es cuántos trabajos reales y agendados salieron de la campaña, y ese número sale de tu medición, no de la configuración del video.',
        },
        {
          kind: 'paragraph',
          text: 'Ignora también la idea de que el ajuste automático arregla un creativo débil. Un video confuso en una forma se vuelve un video confuso en tres. Y si tu seguimiento de leads está roto, ningún formato ayuda, porque Google sigue sin poder aprender qué clics se volvieron trabajos. Lo vimos en nuestro artículo sobre [los Anuncios de Servicios Locales que pasan a Performance Max](/blog/local-services-ads-performance-max-dallas).',
        },
        {
          kind: 'paragraph',
          text: 'Si hoy no usas Performance Max, esto no es motivo para empezar. Arregla primero tu sitio y tu seguimiento, porque el alcance del video solo sirve si la página que lo recibe convierte. En [Systems](/systems) mostramos cómo conectamos anuncios, medición y seguimiento.',
        },
        {
          kind: 'paragraph',
          text: '¿No sabes por dónde se te escapa el marketing? El [Growth Score](/growth-score) gratuito son 12 preguntas y cuatro minutos. Para una revisión humana de tu sitio, tus perfiles y tu camino de leads en siete días, empieza con el [Diagnóstico](/diagnostic).',
        },
      ],
    },
  },
  {
    slug: { en: 'website-shows-one-service-dallas', es: 'sitio-web-muestra-un-solo-servicio-dallas' },
    title: {
      en: 'Your Dallas website makes you look like a one-service business — here’s the fix',
      es: 'Tu sitio web en Dallas te hace ver como un negocio de un solo servicio: el arreglo',
    },
    excerpt: {
      en: 'Your site leads with your most obvious product, so the services that pay you well never get asked about. Here is how a Dallas owner can show the full offer in one afternoon.',
      es: 'Tu sitio abre con tu producto más obvio, así que los servicios que mejor te pagan nadie los pregunta. Así puede un dueño de Dallas mostrar toda su oferta en una tarde.',
    },
    category: 'web-conversion',
    publishedAt: '2026-10-22',
    readingTime: { en: '6 min read', es: '6 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'clarity',
    coverImage: oneServiceCover,
    coverAlt: {
      en: 'One large pale doorway at the center with a single orange thread running through it, while several smaller doorways beside it stay dark and unlit.',
      es: 'Una puerta grande y pálida al centro con un hilo naranja que la cruza, mientras varias puertas más pequeñas a su lado permanecen oscuras y apagadas.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Dallas Website Offer Clarity: Show Every Service | Astratta',
      es: 'Oferta clara en Dallas: muestra cada servicio | Astratta',
    },
    metaDescription: {
      en: 'Visitors to your Dallas website think you sell one thing, so your other services never get asked about. Here is a simple five-step fix, no agency needed.',
      es: 'Quien visita tu sitio en Dallas cree que vendes una sola cosa y nunca pregunta por tus otros servicios. Este es el arreglo en cinco pasos, sin agencia.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'A Dallas owner described it to us like this: “I do several services that pay well, but anyone who lands on my page thinks I only do one thing.” The phone rings for the obvious product. The other lines of the business, the ones that often carry a good share of the revenue, almost never get a call.',
        },
        {
          kind: 'paragraph',
          text: 'If that sounds familiar, your website is probably not broken. It is just telling a smaller story than your business actually has. This fix needs no developer and no agency, only an afternoon and a spreadsheet.',
        },
        {
          kind: 'heading',
          text: 'What actually causes it',
        },
        {
          kind: 'paragraph',
          text: 'In three of the audits we have run for DFW businesses, the pattern was the same. The website and the social profiles were built around the single most obvious product. Everything else was missing, buried in a footer or squeezed into a generic template block.',
        },
        {
          kind: 'paragraph',
          text: 'It happens for ordinary reasons. The first version of the site was built when the business sold one thing. A template had room for one headline and one button. Nobody went back when the business grew. **A visitor decides what you sell in the first few seconds, and they decide using only what is on the screen.**',
        },
        {
          kind: 'paragraph',
          text: 'The cost is quiet. Nobody complains that your site is unclear. They simply never ask about the service you did not show, and you never find out how many people would have.',
        },
        {
          kind: 'paragraph',
          text: 'You can see it yourself in thirty seconds. Open your homepage on your phone, cover everything below the first screen with your thumb, and read only what is left. That is all a new visitor gets before deciding whether to scroll, call or leave.',
        },
        {
          kind: 'heading',
          text: 'The fix, in five steps you can do alone',
        },
        {
          kind: 'heading',
          text: '1. Write down every line of business',
        },
        {
          kind: 'paragraph',
          text: 'Open a blank sheet and list every service you sell, one per row. Next to each, write roughly how much of last year’s revenue it brought in, using your own books. **Rank the rows by money, not by how obvious the service feels.** You will likely find that the line your site hides is higher on the list than you assumed.',
        },
        {
          kind: 'heading',
          text: '2. Put all your lines in the first screen',
        },
        {
          kind: 'paragraph',
          text: 'Rewrite the headline and the sentence under it so they name every main line of business and the city. For example: “Flooring, kitchens and bathrooms for homes in Dallas.” **If a stranger cannot name three things you sell after two seconds on your homepage, the headline is doing too little.**',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Whatever is not in the first screen does not exist for a new visitor.',
          src: oneServiceAllLines,
          alt: 'A tall pale frame with three orange marks of different shapes sitting side by side at its top, all lit equally.',
        },
        {
          kind: 'paragraph',
          text: 'Test it before you publish. Show the new first screen to someone who has never heard of your business, take it away after five seconds, and ask what you sell. If they name only one thing, rewrite the headline again. Repeat with a second person, because one answer can be luck.',
        },
        {
          kind: 'heading',
          text: '3. Name the services in your menu',
        },
        {
          kind: 'paragraph',
          text: 'Replace the generic “Services” button with the actual service names, one link each. A person looking for one specific thing should be able to click it without guessing which page holds it. **A menu item that says what it is beats a menu item that says “Solutions.”**',
        },
        {
          kind: 'heading',
          text: '4. Give each service its own door',
        },
        {
          kind: 'paragraph',
          text: 'Make one page per service, even a short one: what it is, who it is for, a real photo, the price or a range, and one button. Do the same on Instagram by creating one Highlight per service with a clear title. **Each service needs one place where a person can land, understand it and act.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'One door per service turns a vague visit into a specific request.',
          src: oneServiceDoors,
          alt: 'Several narrow doorways in a row, each with a small orange mark above it, one doorway slightly open with warm light behind it.',
        },
        {
          kind: 'heading',
          text: '5. Ask which service they want',
        },
        {
          kind: 'paragraph',
          text: 'Add a single dropdown to your contact form with your service names, and ask the same question every time someone calls or messages you. This costs one field. **It also gives you the only data that proves whether the change worked.**',
        },
        {
          kind: 'heading',
          text: 'How to measure it',
        },
        {
          kind: 'paragraph',
          text: 'The metric is inquiries by service type: how many requests you get for each line of business each month. Where you see it: the dropdown answers in your form inbox, plus a column in your CRM or a plain spreadsheet for phone calls and messages.',
        },
        {
          kind: 'paragraph',
          text: 'Count the 30 days before you make the changes and the 30 days after. The number to watch is the share of inquiries that are not for your main product. If it rises, the site is finally telling the whole story. If total inquiries stay flat, that is still information, and it tells you the next leak is somewhere else.',
        },
        {
          kind: 'quote',
          text: 'Customers cannot ask for a service your website never showed them.',
        },
        {
          kind: 'heading',
          text: 'What not to do',
        },
        {
          kind: 'paragraph',
          text: '**Do not list fifteen services in the headline.** Name your main lines and let the menu carry the detail. A headline with everything in it says nothing, and it reads like a business that has not decided what it is.',
        },
        {
          kind: 'paragraph',
          text: 'Do not rename the menu with words that sound polished but say nothing. Do not hide the lines you want to grow in the footer. And do not spend on ads to push people to a page that still shows one service, because you would pay to send traffic to the same blind spot.',
        },
        {
          kind: 'paragraph',
          text: 'The same logic applies to prices. If a service has no visible number or range, visitors fill the gap with the worst guess. We wrote about that in [why “call for price” costs a Dallas business its leads](/blog/call-for-price-lost-leads-dallas). For a deeper look at how this plays out in one trade, see our page on [home improvement marketing](/industries/home-improvement).',
        },
        {
          kind: 'paragraph',
          text: 'Not sure whether your site is hiding services or whether the leak is somewhere else? The free [Growth Score](/growth-score) is 12 questions and four minutes. For a human review of your site, your profiles and your lead path in seven days, start with the [Diagnostic](/diagnostic).',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Un dueño de Dallas nos lo describió así: “Hago varios servicios que dejan dinero, pero quien ve mi página cree que solo hago una cosa”. El teléfono suena por el producto más obvio. Las otras líneas del negocio, las que muchas veces cargan buena parte de los ingresos, casi nunca reciben una llamada.',
        },
        {
          kind: 'paragraph',
          text: 'Si te suena familiar, lo más probable es que tu sitio no esté roto. Está contando una historia más chica que la de tu negocio. Este arreglo no necesita programador ni agencia, solo una tarde y una hoja de cálculo.',
        },
        {
          kind: 'heading',
          text: 'Qué lo causa de verdad',
        },
        {
          kind: 'paragraph',
          text: 'En tres de las auditorías que hemos hecho a negocios de DFW, el patrón fue el mismo. El sitio y los perfiles de redes estaban armados alrededor del producto más obvio. Todo lo demás faltaba, quedaba enterrado en el pie de página o apretado en un bloque genérico de plantilla.',
        },
        {
          kind: 'paragraph',
          text: 'Pasa por razones normales. La primera versión del sitio se hizo cuando el negocio vendía una sola cosa. La plantilla tenía espacio para un titular y un botón. Nadie volvió a tocarlo cuando el negocio creció. **Un visitante decide qué vendes en los primeros segundos, y lo decide solo con lo que ve en la pantalla.**',
        },
        {
          kind: 'paragraph',
          text: 'El costo es silencioso. Nadie se queja de que tu sitio sea confuso. Simplemente nunca preguntan por el servicio que no les mostraste, y tú nunca sabes cuántos lo habrían hecho.',
        },
        {
          kind: 'paragraph',
          text: 'Puedes verlo tú mismo en treinta segundos. Abre tu página de inicio en el celular, tapa con el pulgar todo lo que queda debajo de la primera pantalla y lee solo lo que sobra. Eso es todo lo que recibe un visitante nuevo antes de decidir si baja, llama o se va.',
        },
        {
          kind: 'heading',
          text: 'El arreglo, en cinco pasos que puedes hacer solo',
        },
        {
          kind: 'heading',
          text: '1. Anota cada línea de negocio',
        },
        {
          kind: 'paragraph',
          text: 'Abre una hoja en blanco y lista cada servicio que vendes, uno por fila. Al lado, escribe más o menos cuánto de los ingresos del año pasado trajo, con tus propios libros. **Ordena las filas por dinero, no por lo obvio que se sienta el servicio.** Es probable que la línea que tu sitio esconde esté más arriba de lo que pensabas.',
        },
        {
          kind: 'heading',
          text: '2. Pon todas tus líneas en la primera pantalla',
        },
        {
          kind: 'paragraph',
          text: 'Reescribe el titular y la frase de abajo para que nombren todas las líneas principales y la ciudad. Por ejemplo: “Pisos, cocinas y baños para casas en Dallas”. **Si un desconocido no puede nombrar tres cosas que vendes después de dos segundos en tu página de inicio, el titular está haciendo poco.**',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Lo que no está en la primera pantalla no existe para un visitante nuevo.',
          src: oneServiceAllLines,
          alt: 'Un marco alto y pálido con tres marcas naranjas de formas distintas, una junto a la otra en su parte superior, todas igual de iluminadas.',
        },
        {
          kind: 'paragraph',
          text: 'Pruébalo antes de publicar. Enséñale la nueva primera pantalla a alguien que nunca haya oído de tu negocio, quítasela a los cinco segundos y pregúntale qué vendes. Si nombra una sola cosa, reescribe el titular otra vez. Repite con una segunda persona, porque una respuesta puede ser suerte.',
        },
        {
          kind: 'heading',
          text: '3. Nombra los servicios en el menú',
        },
        {
          kind: 'paragraph',
          text: 'Cambia el botón genérico “Servicios” por los nombres reales, un enlace cada uno. Quien busca algo específico debería poder hacer clic sin adivinar en qué página está. **Un menú que dice lo que es le gana a uno que dice “Soluciones”.**',
        },
        {
          kind: 'heading',
          text: '4. Dale a cada servicio su propia puerta',
        },
        {
          kind: 'paragraph',
          text: 'Haz una página por servicio, aunque sea corta: qué es, para quién es, una foto real, el precio o un rango, y un botón. Haz lo mismo en Instagram con una Historia Destacada por servicio y un título claro. **Cada servicio necesita un lugar donde alguien pueda llegar, entenderlo y actuar.**',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Una puerta por servicio convierte una visita vaga en una solicitud concreta.',
          src: oneServiceDoors,
          alt: 'Varias puertas angostas en fila, cada una con una pequeña marca naranja arriba, una de ellas entreabierta con luz cálida detrás.',
        },
        {
          kind: 'heading',
          text: '5. Pregunta qué servicio quieren',
        },
        {
          kind: 'paragraph',
          text: 'Agrega un solo menú desplegable a tu formulario de contacto con los nombres de tus servicios, y haz la misma pregunta cada vez que alguien llame o escriba. Cuesta un campo. **Además te da el único dato que prueba si el cambio funcionó.**',
        },
        {
          kind: 'heading',
          text: 'Cómo se mide',
        },
        {
          kind: 'paragraph',
          text: 'La métrica es consultas por tipo de servicio: cuántas solicitudes recibes al mes por cada línea de negocio. Dónde se ve: las respuestas del menú desplegable en la bandeja del formulario, más una columna en tu CRM o en una hoja simple para llamadas y mensajes.',
        },
        {
          kind: 'paragraph',
          text: 'Cuenta los 30 días antes de hacer los cambios y los 30 días después. El número que importa es la parte de consultas que no son de tu producto principal. Si sube, el sitio por fin cuenta la historia completa. Si el total se queda igual, también es información: te dice que la próxima fuga está en otro lado.',
        },
        {
          kind: 'quote',
          text: 'Los clientes no pueden pedir un servicio que tu sitio nunca les mostró.',
        },
        {
          kind: 'heading',
          text: 'Qué NO hacer',
        },
        {
          kind: 'paragraph',
          text: '**No pongas quince servicios en el titular.** Nombra tus líneas principales y deja que el menú cargue el detalle. Un titular que lo dice todo no dice nada, y suena a un negocio que no ha decidido qué es.',
        },
        {
          kind: 'paragraph',
          text: 'No renombres el menú con palabras que suenan pulidas pero no dicen nada. No escondas en el pie de página las líneas que quieres hacer crecer. Y no gastes en anuncios para mandar gente a una página que todavía muestra un solo servicio, porque pagarías por llevar tráfico al mismo punto ciego.',
        },
        {
          kind: 'paragraph',
          text: 'La misma lógica aplica a los precios. Si un servicio no tiene un número o un rango visible, el visitante llena el hueco con la peor suposición. Lo vimos en [por qué “llama para cotizar” le cuesta leads a un negocio de Dallas](/blog/call-for-price-lost-leads-dallas). Para ver cómo se juega esto en un rubro, mira nuestra página de [marketing para home improvement](/industries/home-improvement).',
        },
        {
          kind: 'paragraph',
          text: '¿No sabes si tu sitio esconde servicios o si la fuga está en otro lado? El [Growth Score](/growth-score) gratuito son 12 preguntas y cuatro minutos. Para una revisión humana de tu sitio, tus perfiles y tu camino de leads en siete días, empieza con el [Diagnóstico](/diagnostic).',
        },
      ],
    },
  },
  {
    slug: { en: 'google-ads-auto-promotions-dallas', es: 'promociones-automaticas-google-ads-dallas' },
    title: {
      en: 'Google Ads now pulls deals off your website: what Dallas business owners should check first',
      es: 'Google Ads ahora saca ofertas de tu sitio web: lo que debe revisar primero un negocio de Dallas',
    },
    excerpt: {
      en: 'Google Ads can now read the deals on your website and attach them to your ads on its own. For a Dallas–Fort Worth business, the risk is an old offer showing up as if it were current.',
      es: 'Google Ads ahora puede leer las ofertas de tu sitio y ponerlas en tus anuncios por su cuenta. Para un negocio de Dallas–Fort Worth, el riesgo es que una oferta vieja salga como si fuera actual.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-10-27',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: autoPromoCover,
    coverAlt: {
      en: 'A pale web page frame with one small orange tag lifting off it and floating toward a separate ad card, pulled by a thin thread.',
      es: 'Un marco pálido de página web con una pequeña etiqueta naranja que se despega y flota hacia una tarjeta de anuncio aparte, jalada por un hilo delgado.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Dallas Google Ads Auto Promotions: What to Check | Astratta',
      es: 'Promociones automáticas de Google Ads en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Google Ads now reads deals off your website and adds them to ads. What a Dallas business should check this week so no expired offer goes out in your name.',
      es: 'Google Ads ahora lee las ofertas de tu sitio y las suma a tus anuncios. Qué debe revisar esta semana un negocio de Dallas para que no salga una oferta vencida.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'If you run Google Ads for a Dallas business, Google may now be advertising offers you never wrote an ad for. According to reports based on a Google email, from October 12, 2026 Google Ads scans your website for deals and coupons and attaches them to eligible Search and Performance Max ads as promotion assets, unless you switch the feature off.',
        },
        {
          kind: 'paragraph',
          text: 'The rule is narrow. It reportedly applies to campaigns that have location assets linked and no promotion assets of their own. Each promotion is said to serve for under 24 hours and is renewed only while the offer is still visible on your site. Reports differ on dates and details, so treat your own account as the source of truth, not any article, this one included.',
        },
        {
          kind: 'heading',
          text: 'Why this matters in Dallas–Fort Worth',
        },
        {
          kind: 'paragraph',
          text: 'Small-business sites in DFW collect old offers the way garages collect boxes. A seasonal discount banner nobody removed. A “free estimate” line from a campaign that ended. A financing note from a partner you no longer use. Until now, those leftovers only confused the people who happened to read them.',
        },
        {
          kind: 'paragraph',
          text: 'Now Google reads that text and can put it in an ad, in front of people who never saw your site. **The risk is not that Google shows a deal; it is that Google decides which of your old offers is the current one.**',
        },
        {
          kind: 'paragraph',
          text: 'Picture a Dallas roofing company with a storm-season discount still sitting in the footer in the middle of winter. The ad runs, the click costs money, the caller asks for the discount, and the owner either honors a deal that was never meant to last or loses the job in an awkward argument. Nobody did anything wrong on purpose. The page just said something the business no longer meant.',
        },
        {
          kind: 'paragraph',
          text: 'This is also a restaurant and med spa problem. A Dallas restaurant that ran a lunch special last spring, or a med spa that posted a first-visit offer for a launch week, may still have that text live. The offer feels dead to the owner because the campaign ended. To a crawler, a sentence on a page is a sentence on a page, and nothing on it says “expired”.',
        },
        {
          kind: 'paragraph',
          text: 'There is an upside. If you do have a real, current offer, an ad that names it is more specific than one that does not, and you did not have to write it. That only works when the offer on the page is true today.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Google reads the page you published, not the page you meant to publish.',
          src: autoPromoPageOffer,
          alt: 'A pale page frame with three small tags on it, one glowing orange, and a thin thread rising from the glowing tag toward an ad card.',
        },
        {
          kind: 'heading',
          text: 'What to do this week',
        },
        {
          kind: 'heading',
          text: '1. Find out whether it is on for your account',
        },
        {
          kind: 'paragraph',
          text: 'Reports point to the account-level automated assets settings: Assets, then account-level automated assets, then Advanced settings, where Automated promotions can be turned off. If an agency or freelancer runs your ads, send one message: “Are automated promotions on for our account, and who decided that?” **If nobody can answer, assume it is on and act as if it is.**',
        },
        {
          kind: 'heading',
          text: '2. Read your site the way Google does',
        },
        {
          kind: 'paragraph',
          text: 'Open your home page, your service pages and the pages your ads land on. Look in banners, pop-ups, footers and sidebars for anything that sounds like a deal: a percentage, a coupon, a free offer, a financing line. **Every offer a visitor can see on your site, Google can read.** Write down each one and mark it true or expired.',
        },
        {
          kind: 'heading',
          text: '3. Fix the page first, then decide on or off',
        },
        {
          kind: 'paragraph',
          text: 'Delete what is expired and correct what is wrong. Then choose. If you have a real offer you will honor, leaving the feature on can help. If your offers change often or you cannot promise them, turn it off. **Your own promotion asset is better than Google’s guess**, and under the eligibility rule reported so far, adding your own means the automatic one does not apply.',
        },
        {
          kind: 'heading',
          text: '4. Write it down and look again in a week',
        },
        {
          kind: 'paragraph',
          text: 'Note the decision and the date in one shared line. Then check the assets report for any promotion you did not write. **A setting nobody reviews is a setting nobody owns.** Repeat the check each time you change a banner or launch a seasonal offer, because the page is now part of your ad.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'One account-level switch decides whether Google speaks for you.',
          src: autoPromoSwitch,
          alt: 'A single small orange switch on a pale panel, with a thin thread running from it to a floating ad card.',
        },
        {
          kind: 'quote',
          text: 'Your website is now part of your ad copy, whether you wrote it for that or not.',
        },
        {
          kind: 'heading',
          text: 'What to ignore',
        },
        {
          kind: 'paragraph',
          text: '**Ignore the idea that this is a free conversion boost.** More text in an ad can help or hurt. The only number that settles it is how many real, booked jobs came from the campaign, and that comes from your tracking, not from the promotion setting.',
        },
        {
          kind: 'paragraph',
          text: 'Ignore the panic, too. If your campaigns do not use location assets, or you already run your own promotion assets, this may not touch you at all. Do the five-minute check before you change anything.',
        },
        {
          kind: 'paragraph',
          text: 'And ignore anyone who says the fix is a bigger ad budget. If an offer is wrong, more spend only spreads it faster. We covered a related shift in our post on [Local Services Ads moving into Performance Max](/blog/local-services-ads-performance-max-dallas), where the same rule applied: Google acts on the signals you give it, so the signals have to be true.',
        },
        {
          kind: 'paragraph',
          text: 'If you are not running Google Ads today, this does not change your plan. Fix your site and your follow-up first. Our [Systems](/systems) page shows how we connect ads, tracking and follow-up.',
        },
        {
          kind: 'paragraph',
          text: 'Not sure where your marketing leaks? The free [Growth Score](/growth-score) is 12 questions and four minutes. For a human review of your site, your profiles and your lead path in seven days, start with the [Diagnostic](/diagnostic).',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Si pautas en Google Ads para un negocio en Dallas, Google puede estar anunciando ofertas para las que nunca escribiste un anuncio. Según reportes basados en un correo de Google, desde el 12 de octubre de 2026 Google Ads revisa tu sitio web en busca de ofertas y cupones y los suma a los anuncios elegibles de Búsqueda y Performance Max como recursos de promoción, a menos que apagues la función.',
        },
        {
          kind: 'paragraph',
          text: 'La regla es estrecha. Según los reportes, aplica a campañas con recursos de ubicación vinculados y sin recursos de promoción propios. Se dice que cada promoción se muestra menos de 24 horas y se renueva solo mientras la oferta siga visible en tu sitio. Los reportes difieren en fechas y detalles, así que toma tu propia cuenta como fuente de verdad, no un artículo, este incluido.',
        },
        {
          kind: 'heading',
          text: 'Por qué importa en Dallas–Fort Worth',
        },
        {
          kind: 'paragraph',
          text: 'Los sitios de negocios chicos en DFW acumulan ofertas viejas como un garaje acumula cajas. Un banner de descuento de temporada que nadie quitó. Una línea de “cotización gratis” de una campaña que ya terminó. Una nota de financiamiento de un aliado que ya no usas. Hasta ahora, esos restos solo confundían a quien los leía por casualidad.',
        },
        {
          kind: 'paragraph',
          text: 'Ahora Google lee ese texto y puede ponerlo en un anuncio, frente a gente que nunca vio tu sitio. **El riesgo no es que Google muestre una oferta; es que decida cuál de tus ofertas viejas es la vigente.**',
        },
        {
          kind: 'paragraph',
          text: 'Imagina una empresa de techos en Dallas con un descuento de temporada de tormentas todavía en el pie de página en pleno invierno. Sale el anuncio, el clic cuesta, el cliente llama pidiendo el descuento y el dueño o respeta una oferta que nunca debió durar, o pierde el trabajo en una discusión incómoda. Nadie hizo nada a propósito. La página solo decía algo que el negocio ya no quería decir.',
        },
        {
          kind: 'paragraph',
          text: 'Esto también le pasa a restaurantes y med spas. Un restaurante de Dallas que corrió un especial de almuerzo la primavera pasada, o un med spa que publicó una oferta de primera visita por una semana de lanzamiento, quizá todavía tenga ese texto vivo. Para el dueño la oferta está muerta porque la campaña terminó. Para un rastreador, una frase en la página es una frase en la página, y ninguna dice “vencida”.',
        },
        {
          kind: 'paragraph',
          text: 'También hay ventaja. Si tienes una oferta real y vigente, un anuncio que la nombra es más concreto que uno que no, y no tuviste que escribirlo. Eso solo funciona cuando la oferta de la página es cierta hoy.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Google lee la página que publicaste, no la que querías publicar.',
          src: autoPromoPageOffer,
          alt: 'Un marco pálido de página con tres etiquetas pequeñas, una brillando en naranja, y un hilo delgado que sube desde la etiqueta brillante hacia una tarjeta de anuncio.',
        },
        {
          kind: 'heading',
          text: 'Qué hacer esta semana',
        },
        {
          kind: 'heading',
          text: '1. Averigua si está activo en tu cuenta',
        },
        {
          kind: 'paragraph',
          text: 'Los reportes señalan la configuración de recursos automáticos a nivel de cuenta: Recursos, luego recursos automáticos a nivel de cuenta, luego Configuración avanzada, donde se pueden apagar las promociones automáticas. Si te maneja los anuncios una agencia o un freelancer, mándale un solo mensaje: “¿Están activas las promociones automáticas en nuestra cuenta y quién lo decidió?”. **Si nadie sabe contestar, da por hecho que están activas y actúa en consecuencia.**',
        },
        {
          kind: 'heading',
          text: '2. Lee tu sitio como lo lee Google',
        },
        {
          kind: 'paragraph',
          text: 'Abre tu página de inicio, tus páginas de servicio y las páginas a las que llegan tus anuncios. Busca en banners, ventanas emergentes, pies de página y barras laterales cualquier cosa que suene a oferta: un porcentaje, un cupón, algo gratis, una línea de financiamiento. **Toda oferta que un visitante ve en tu sitio, Google la puede leer.** Anota cada una y márcala como vigente o vencida.',
        },
        {
          kind: 'heading',
          text: '3. Primero arregla la página, después decide si lo dejas o no',
        },
        {
          kind: 'paragraph',
          text: 'Borra lo vencido y corrige lo erróneo. Luego decide. Si tienes una oferta real que vas a respetar, dejar la función activa puede ayudarte. Si tus ofertas cambian seguido o no puedes garantizarlas, apágala. **Un recurso de promoción propio es mejor que la suposición de Google**, y con la regla de elegibilidad reportada hasta ahora, poner el tuyo hace que la automática no aplique.',
        },
        {
          kind: 'heading',
          text: '4. Anótalo y vuelve a mirar en una semana',
        },
        {
          kind: 'paragraph',
          text: 'Deja la decisión y la fecha en una línea compartida. Después revisa el informe de recursos por si hay alguna promoción que no escribiste. **Una configuración que nadie revisa es una configuración que nadie tiene a cargo.** Repite la revisión cada vez que cambies un banner o lances una oferta de temporada, porque ahora la página es parte de tu anuncio.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Un interruptor a nivel de cuenta decide si Google habla por ti.',
          src: autoPromoSwitch,
          alt: 'Un solo interruptor naranja pequeño sobre un panel pálido, con un hilo delgado que va de él a una tarjeta de anuncio flotante.',
        },
        {
          kind: 'quote',
          text: 'Tu sitio web ya es parte del texto de tu anuncio, lo hayas escrito para eso o no.',
        },
        {
          kind: 'heading',
          text: 'Qué ignorar',
        },
        {
          kind: 'paragraph',
          text: '**Ignora la idea de que esto es un impulso gratis a las conversiones.** Más texto en un anuncio puede ayudar o perjudicar. El único número que lo define es cuántos trabajos reales y agendados salieron de la campaña, y ese número sale de tu medición, no de la configuración de promociones.',
        },
        {
          kind: 'paragraph',
          text: 'Ignora también el pánico. Si tus campañas no usan recursos de ubicación, o ya tienes tus propios recursos de promoción, esto quizá ni te toque. Haz la revisión de cinco minutos antes de cambiar nada.',
        },
        {
          kind: 'paragraph',
          text: 'Y no le hagas caso a quien diga que la solución es subir el presupuesto. Si una oferta está mal, gastar más solo la reparte más rápido. Vimos un cambio parecido en nuestro artículo sobre [los Anuncios de Servicios Locales que pasan a Performance Max](/blog/local-services-ads-performance-max-dallas), donde aplicaba la misma regla: Google actúa sobre las señales que le das, así que las señales tienen que ser ciertas.',
        },
        {
          kind: 'paragraph',
          text: 'Si hoy no usas Google Ads, esto no cambia tu plan. Arregla primero tu sitio y tu seguimiento. En [Systems](/systems) mostramos cómo conectamos anuncios, medición y seguimiento.',
        },
        {
          kind: 'paragraph',
          text: '¿No sabes por dónde se te escapa el marketing? El [Growth Score](/growth-score) gratuito son 12 preguntas y cuatro minutos. Para una revisión humana de tu sitio, tus perfiles y tu camino de leads en siete días, empieza con el [Diagnóstico](/diagnostic).',
        },
      ],
    },
  },
  {
    slug: { en: 'gbp-missing-website-link-dallas', es: 'ficha-google-sin-sitio-web-dallas' },
    title: {
      en: 'Your Dallas Google listing has no website button, and customers leave',
      es: 'Tu ficha de Google en Dallas no tiene botón de sitio web, y el cliente se va',
    },
    excerpt: {
      en: 'People find you on the map, then hit a dead end because the website field is empty or points nowhere. Here’s the four-step, no-agency fix and the one number that proves it worked.',
      es: 'La gente te encuentra en el mapa y se topa con un callejón sin salida porque el campo de sitio web está vacío o no lleva a nada. Este es el arreglo de cuatro pasos sin agencia y el número que prueba que funcionó.',
    },
    category: 'web-conversion',
    publishedAt: '2026-10-29',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'gbp',
    coverImage: gbpWebsiteLinkCover,
    coverAlt: {
      en: 'A glowing orange map pin above a row of buttons, with one empty slot in the row where a button should be, leading nowhere.',
      es: 'Un marcador de mapa naranja brillante sobre una fila de botones, con un hueco vacío en la fila donde debería haber un botón, que no lleva a ningún lado.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Google Profile Missing a Website Link? Dallas Fix | Astratta',
      es: 'Ficha de Google sin Sitio Web en Dallas: Arreglo | Astratta',
    },
    metaDescription: {
      en: 'Your Dallas Google Business Profile gets found, but with no website link customers can’t see your menu or services. Four no-agency steps, and the metric.',
      es: 'Tu ficha de Google en Dallas aparece, pero sin enlace al sitio web el cliente no ve tu menú ni tus servicios. Arreglo de cuatro pasos sin agencia y su métrica.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: '"I show up on the Google map, but people leave because there’s nowhere to see my menu or my full list of services." Dallas–Fort Worth owners tell us some version of this all the time. The listing is doing its job: it got found. Then the customer, phone in hand, tries to check one detail before deciding, and there is nothing to tap.',
        },
        {
          kind: 'paragraph',
          text: 'In three of the audits we ran for local businesses, the Google Business Profile had no website connected, or the field had been left blank. **A profile with no website link is a dead end: the person who wants to confirm one thing before they visit or buy has no button to press, so the only moves left are guessing or leaving.** It usually happens at setup. Someone claims the profile in a hurry, skips the optional fields, and nobody opens it again.',
        },
        {
          kind: 'paragraph',
          text: 'The cost is invisible. Nobody emails to say they couldn’t find your menu; they just don’t come in. The profile’s own numbers still look fine, because a view gets counted and the click that never happened does not. That is why this problem survives for years in listings that otherwise look healthy.',
        },
        { kind: 'heading', text: '1. See the profile the way a stranger sees it' },
        {
          kind: 'paragraph',
          text: 'On your phone, open a private tab and search your business name plus Dallas. Look at the row of buttons under the name: Call, Directions, Website. If Website is missing, you have found the problem. If it is there, tap it. Many owners discover the link points to an old domain, a page that errors out, or a site that was never finished.',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'A customer who can’t check one detail doesn’t ask you. They open the next result.',
          src: gbpWebsiteLinkEmptyField,
          alt: 'A row of three round buttons in muted indigo with a fourth slot left empty as a dashed outline, a thin line running from it into blank space.',
        },
        { kind: 'heading', text: '2. Add or correct the URL in the profile editor' },
        {
          kind: 'paragraph',
          text: 'Sign in with the Google account that owns the profile and search your business name. Choose to edit the profile, open Business information, and find the Website field under contact details. Paste the full address starting with https://, save, and wait for Google to confirm the edit. **This is a two-minute change, and it is the only step that puts a button in front of customers.** If the profile also offers fields for a menu or appointment link, fill those in too.',
        },
        {
          kind: 'paragraph',
          text: 'Use the exact address of your live site, and check it for typos, because a single wrong character sends people to an error page. If you don’t have a website yet, a one-page site you can build yourself in an afternoon, with your services, hours, phone number and a way to contact you, beats an empty field. When you want something built properly, that is what our [Foundation](/foundation) work is for.',
        },
        { kind: 'heading', text: '3. Send the click to the page that answers the question' },
        {
          kind: 'paragraph',
          text: 'The homepage is not always the right destination. A diner checking the profile wants the menu. Someone shopping for a used car wants the inventory. A person comparing service providers wants the services page. **The best link is the one that answers the exact question the person had when they tapped it, so choose it deliberately instead of defaulting to the homepage.** If that page doesn’t exist yet, our post on [a website that shows only one service](/blog/website-shows-one-service-dallas) covers how to build it.',
        },
        {
          kind: 'paragraph',
          text: 'If your menu or price list is a PDF, open it on your phone and check that you can read it without pinching and zooming. A plain web page loads faster, reads better on a small screen, and gives Google text it can actually index.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'The link’s job isn’t to bring people to your site. It’s to answer the question they came with.',
          src: gbpWebsiteLinkClickPath,
          alt: 'A single orange line running from a map pin straight through a doorway shape into a lit rectangle, while faint grey lines wander off in other directions.',
        },
        { kind: 'heading', text: '4. Tag the link and test it on a phone' },
        {
          kind: 'paragraph',
          text: 'Add tracking to the end of the URL so Google Analytics 4 can tell you where the visit came from, for example ?utm_source=google&utm_medium=organic&utm_campaign=business-profile. Save it, then repeat step one in a private tab on your phone. **Tap the button yourself and confirm it opens the right page, quickly, and that nothing covers the content on a small screen.** Do this once and write down the exact tagged address, so nobody changes it by accident later.',
        },
        {
          kind: 'paragraph',
          text: 'Take a screenshot of your Performance numbers before you change anything. It takes ten seconds and gives you an honest baseline, so in a month you are comparing real numbers and not your memory of them.',
        },
        { kind: 'heading', text: 'How you measure it' },
        {
          kind: 'paragraph',
          text: 'Open the Performance section of your Google Business Profile and note the number of website clicks. Compare four weeks after the fix against the four weeks before it. Then open Google Analytics 4, go to Reports, then Acquisition, and filter for the campaign name you used in the tag. **Website clicks rising while your profile views stay roughly flat is the proof that the dead end is gone.** Keep an eye on calls and directions too; they shouldn’t drop.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t create a second profile to get a clean start. That adds a duplicate, and we cover why that hurts in our guide to [outdated Google profiles](/blog/outdated-google-profile-dfw). Don’t point the button at a "coming soon" page or a page with a pop-up that blocks the menu. And don’t spend on ads to send more people to a profile that still has nowhere for them to go.',
        },
        {
          kind: 'quote',
          text: 'A listing that gets seen but can’t be clicked is a billboard with no phone number.',
        },
        {
          kind: 'paragraph',
          text: 'You can fix this in an afternoon without hiring anyone. If you want to know where else the path from search to inquiry breaks, the [Growth Score](/growth-score) is a free, 12-question, four-minute check you can take right now. And if you would rather have a person review the whole picture, the [Diagnostic](/diagnostic) is a $297, seven-day human review with a real deliverable.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: '"Aparezco en el mapa de Google, pero la gente se sale porque no hay dónde ver mi menú ni mi lista completa de servicios." Los dueños de negocio en Dallas–Fort Worth nos dicen alguna versión de esto todo el tiempo. La ficha cumplió su trabajo: te encontraron. Luego el cliente, con el celular en la mano, quiere confirmar un dato antes de decidir, y no hay nada que tocar.',
        },
        {
          kind: 'paragraph',
          text: 'En tres de las auditorías que hicimos a negocios locales, la ficha de Google no tenía sitio web conectado, o el campo se había dejado vacío. **Una ficha sin enlace al sitio web es un callejón sin salida: quien quiere confirmar una cosa antes de ir o comprar no tiene botón que tocar, y solo le quedan dos opciones: adivinar o irse.** Casi siempre pasa al crear la ficha. Alguien la reclama con prisa, salta los campos opcionales y nadie la vuelve a abrir.',
        },
        {
          kind: 'paragraph',
          text: 'El costo es invisible. Nadie te escribe para decirte que no encontró tu menú; simplemente no llega. Los números de la propia ficha se ven bien, porque la vista se cuenta y el clic que nunca ocurrió no. Por eso este problema dura años en fichas que por lo demás se ven sanas.',
        },
        { kind: 'heading', text: '1. Mira tu ficha como la ve un desconocido' },
        {
          kind: 'paragraph',
          text: 'En tu celular, abre una pestaña privada y busca el nombre de tu negocio más Dallas. Mira la fila de botones debajo del nombre: Llamar, Cómo llegar, Sitio web. Si falta Sitio web, ya encontraste el problema. Si está, tócalo. A muchos dueños les pasa que descubren que el enlace lleva a un dominio viejo, a una página con error o a un sitio que nunca se terminó.',
        },
        {
          kind: 'image',
          variant: 'gbp',
          caption: 'El cliente que no puede revisar un dato no te pregunta a ti. Abre el siguiente resultado.',
          src: gbpWebsiteLinkEmptyField,
          alt: 'Una fila de tres botones redondos en índigo apagado con un cuarto lugar vacío, marcado con línea punteada, y una línea delgada que sale de él hacia un espacio en blanco.',
        },
        { kind: 'heading', text: '2. Agrega o corrige la URL en el editor de la ficha' },
        {
          kind: 'paragraph',
          text: 'Entra con la cuenta de Google que administra la ficha y busca el nombre de tu negocio. Elige editar el perfil, abre Información de la empresa y busca el campo Sitio web dentro de los datos de contacto. Pega la dirección completa empezando con https://, guarda y espera a que Google confirme el cambio. **Son dos minutos de trabajo y es el único paso que de verdad pone un botón frente al cliente.** Si la ficha también ofrece campos para el menú o para agendar citas, llénalos también.',
        },
        {
          kind: 'paragraph',
          text: 'Usa la dirección exacta de tu sitio activo y revísala bien, porque un solo carácter equivocado manda a la gente a una página de error. Si todavía no tienes sitio web, una página sencilla que armes tú en una tarde, con tus servicios, horarios, teléfono y una forma de contactarte, es mejor que un campo vacío. Cuando quieras algo bien hecho, para eso existe nuestro trabajo de [Foundation](/foundation).',
        },
        { kind: 'heading', text: '3. Manda el clic a la página que responde la pregunta' },
        {
          kind: 'paragraph',
          text: 'La página de inicio no siempre es el destino correcto. Quien revisa un restaurante quiere el menú. Quien busca un carro usado quiere el inventario. Quien compara proveedores de un servicio quiere la página de servicios. **El mejor enlace es el que responde la duda exacta que tenía la persona cuando tocó el botón, así que elígelo a propósito y no lo dejes en el inicio por costumbre.** Si esa página todavía no existe, nuestro artículo sobre [un sitio web que muestra un solo servicio](/blog/website-shows-one-service-dallas) explica cómo armarla.',
        },
        {
          kind: 'paragraph',
          text: 'Si tu menú o lista de precios es un PDF, ábrelo en tu celular y confirma que se lee sin pellizcar ni hacer zoom. Una página web sencilla carga más rápido, se lee mejor en pantalla chica y le da a Google texto que sí puede indexar.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'El enlace no sirve para traer gente a tu sitio. Sirve para responder la duda con la que llegó.',
          src: gbpWebsiteLinkClickPath,
          alt: 'Una sola línea naranja que sale de un marcador de mapa, atraviesa la silueta de una puerta y llega a un rectángulo iluminado, mientras líneas grises tenues se pierden en otras direcciones.',
        },
        { kind: 'heading', text: '4. Etiqueta el enlace y pruébalo en el celular' },
        {
          kind: 'paragraph',
          text: 'Agrega seguimiento al final de la URL para que Google Analytics 4 te diga de dónde vino la visita, por ejemplo ?utm_source=google&utm_medium=organic&utm_campaign=business-profile. Guarda y repite el paso uno en una pestaña privada del celular. **Toca el botón tú mismo y confirma que abre la página correcta, rápido, y que nada tapa el contenido en una pantalla chica.** Hazlo una vez y anota la dirección exacta con etiquetas, para que nadie la cambie por accidente después.',
        },
        {
          kind: 'paragraph',
          text: 'Toma una captura de tus números de Rendimiento antes de cambiar nada. Toma diez segundos y te da un punto de partida honesto, para que en un mes compares números reales y no lo que recuerdas.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Abre la sección Rendimiento de tu ficha de Google y anota los clics al sitio web. Compara las cuatro semanas posteriores al arreglo con las cuatro anteriores. Después entra a Google Analytics 4, ve a Informes, luego Adquisición, y filtra por el nombre de campaña que usaste en la etiqueta. **Que los clics al sitio web suban mientras las vistas de la ficha se quedan más o menos igual es la prueba de que el callejón sin salida desapareció.** Vigila también las llamadas y las indicaciones; no deberían bajar.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No crees una segunda ficha para empezar de cero. Eso suma un duplicado, y en nuestra guía sobre [fichas de Google desactualizadas](/blog/outdated-google-profile-dfw) explicamos por qué daña. No apuntes el botón a una página de "próximamente" ni a una con una ventana emergente que tape el menú. Y no gastes en anuncios para mandar más gente a una ficha que todavía no tiene a dónde llevarla.',
        },
        {
          kind: 'quote',
          text: 'Una ficha que se ve pero no se puede tocar es un espectacular sin número de teléfono.',
        },
        {
          kind: 'paragraph',
          text: 'Esto se arregla en una tarde y sin contratar a nadie. Si quieres saber en qué otro punto se rompe el camino entre la búsqueda y la consulta, el [Growth Score](/growth-score) es una revisión gratis de 12 preguntas y cuatro minutos que puedes hacer ahora mismo. Y si prefieres que una persona revise el panorama completo, el [Diagnóstico](/diagnostic) cuesta $297, dura siete días y es una revisión humana con un entregable real.',
        },
      ],
    },
  },
  {
    slug: { en: 'meta-pixel-device-conversions-dallas', es: 'pixel-meta-conversiones-en-dispositivo-dallas' },
    title: {
      en: 'Meta’s Pixel counts more conversions from Nov 12 — what Dallas advertisers should do first',
      es: 'El Pixel de Meta contará más conversiones desde el 12 de noviembre — qué debe hacer primero un anunciante de Dallas',
    },
    excerpt: {
      en: 'Meta is switching on a Pixel setting that matches purchases on the customer’s own device. Your conversions will rise on paper. Here’s what a Dallas–Fort Worth business checks first, so the bigger number doesn’t fool you.',
      es: 'Meta activa una opción del Pixel que empareja compras en el dispositivo del propio cliente. En el papel, tus conversiones van a subir. Esto es lo que revisa primero un negocio de Dallas–Fort Worth para que el número más grande no lo engañe.',
    },
    category: 'digital-marketing',
    publishedAt: '2026-11-10',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: metaPixelCover,
    coverAlt: {
      en: 'A column of small tally marks in muted indigo growing taller with a pale outlined extension on top, beside one unchanged solid orange coin that stays the same size.',
      es: 'Una columna de pequeñas marcas de conteo en índigo apagado que crece con una extensión pálida de solo contorno, junto a una moneda naranja sólida que no cambia de tamaño.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Meta Pixel Nov 12 Change: Dallas Advertisers | Astratta',
      es: 'Pixel de Meta 12 de nov: Anunciantes en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Meta’s Pixel will count more conversions from Nov 12. What a Dallas business should screenshot, check and ignore this week so the bigger number doesn’t mislead.',
      es: 'El Pixel de Meta contará más conversiones desde el 12 de noviembre. Qué debe capturar, revisar e ignorar un negocio de Dallas esta semana para no confundirse.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'If you run Meta ads for a Dallas–Fort Worth business, a new Pixel setting is about to change the numbers in your account. It is called "Measure conversions on customer devices," and trade-press reports say Events Manager shows it starting November 12, 2026. Outside the EU and UK, the reports say it is on by default. Meta’s own help pages don’t state the date, so confirm what you see in your own account.',
        },
        {
          kind: 'paragraph',
          text: 'Here is what it does. When someone buys after seeing your ad, Meta can match that purchase on the shopper’s own phone or computer, using details the customer already gave your business, such as an email address, plus temporary device data that doesn’t identify them. Meta receives only the fact that a purchase happened and which campaign gets the credit. The practical result: your ad account will report more conversions than it did last week.',
        },
        { kind: 'heading', text: 'Why this matters for a Dallas business' },
        {
          kind: 'paragraph',
          text: 'After November 12, an owner running Meta ads will open the dashboard and see conversions go up. Nothing about the ad changed. **A bigger conversion number after a measurement change is a new way of counting, not a new batch of customers.** If you don’t know that, you may raise the budget on a result that was never real.',
        },
        {
          kind: 'paragraph',
          text: 'The risk is sharper for service businesses. A "conversion" in Meta can be a form fill, a message or a purchase event, and none of those is a booked job. Contractors, med spas and restaurants already live with the gap between a lead and a customer. Our post on [Local Services Ads moving into Performance Max](/blog/local-services-ads-performance-max-dallas) makes the same point for Google: the platform optimizes for whatever you tell it counts.',
        },
        {
          kind: 'paragraph',
          text: 'There is a quieter question too. Your customers’ emails are the raw material for this matching. Ask whoever manages your website whether your privacy policy honestly covers how that data gets used.',
        },
        { kind: 'heading', text: '1. Screenshot your numbers today' },
        {
          kind: 'paragraph',
          text: 'Before November 12, open Ads Manager and screenshot the last 30 days: conversions, cost per result and spend, campaign by campaign. **Without a "before" picture, you can’t tell a real improvement from a counting change.** Write the date on it.',
        },
        {
          kind: 'paragraph',
          text: 'Do it campaign by campaign, not just the account total. The campaign with the most spend is where a counting change matters most.',
        },
        {
          kind: 'paragraph',
          text: 'Then add one number the platform doesn’t own: how many calls, forms and bookings your business actually received in those same weeks, taken from your phone log, your inbox and your calendar.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'When the ruler gets longer, the room didn’t get bigger. Measure the room.',
          src: metaPixelExtraTally,
          alt: 'A column of indigo tally marks with a pale dashed extension added on top, next to a single solid orange coin of unchanged size.',
        },
        { kind: 'heading', text: '2. Check the setting in Events Manager' },
        {
          kind: 'paragraph',
          text: 'Open Events Manager, choose your Pixel and go to Settings. Look for "Measure conversions on customer devices" and note whether it is on and what start date it shows. **Decide on purpose whether to leave it on, instead of letting the default decide for you.** If an agency or freelancer runs your ads, ask them in writing what the setting is and when they saw it.',
        },
        {
          kind: 'paragraph',
          text: 'Leaving it on is reasonable if your ads sell something online and you want fuller reporting. Turning it off is reasonable if you need clean before-and-after comparisons for the next month. Either is fine. Not knowing is the only bad answer.',
        },
        { kind: 'heading', text: '3. Judge the ads against your own count' },
        {
          kind: 'paragraph',
          text: 'For four weeks after November 12, compare Meta’s conversions with what you can verify yourself: calls, filled forms, messages answered, appointments booked. **If Meta’s count rises and your own count stays flat, the ad did not get better; the ruler got longer.** Judge cost per real lead, not cost per reported result.',
        },
        {
          kind: 'paragraph',
          text: 'Be strict about what you count. A message nobody answered is not a lead you won, and a call that went to voicemail is not a booking. Count only what a person at your business followed up on, and write down what happened to each one. That small discipline is worth more than any setting inside the ad platform.',
        },
        {
          kind: 'paragraph',
          text: 'A simple weekly sheet is enough: week, spend, Meta-reported conversions, real inquiries, real jobs or bookings. Five columns, ten minutes on Friday. If you don’t track real inquiries yet, start there. Our post on [missed calls and lost jobs](/blog/missed-calls-lost-jobs-dfw) shows where those leaks usually hide.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'The only count that pays your rent is the one you can name customer by customer.',
          src: metaPixelOwnLedger,
          alt: 'A plain indigo ledger rectangle with one orange check line, beside a faded dashboard shape drawn in thin grey outline.',
        },
        { kind: 'heading', text: '4. Hold budget decisions for two weeks' },
        {
          kind: 'paragraph',
          text: 'Don’t raise or cut spend on the strength of the first week. Any change in how results are counted makes the first days hard to read. Two full weeks of comparison against your screenshot is the minimum before you move money. **The decision to spend more should come from leads you can name, not from a line that went up.**',
        },
        {
          kind: 'paragraph',
          text: 'If the real numbers do improve, good. You will know it, and you will know why. If they don’t, you have just saved yourself a budget increase that would have bought nothing.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Ignore any email that treats the new numbers as a win before they have been compared with real inquiries. Ignore anyone who says this setting makes your ads obviously better or obviously worse; nobody can know that for your account yet. And ignore the urge to rebuild your campaigns this week. This is a measurement setting, not a reason to start over.',
        },
        {
          kind: 'quote',
          text: 'A conversion count that grows when you change the ruler is not growth.',
        },
        {
          kind: 'paragraph',
          text: 'If you are not sure whether your ads bring real inquiries or only reported conversions, start with the [Growth Score](/growth-score): free, 12 questions, four minutes. If you want a person to trace the path from ad to booked job, the [Diagnostic](/diagnostic) is a $297, seven-day human review with a real deliverable. And when the tracking has to live inside the business for good, that is the territory of our [Systems](/systems) plans.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Si anuncias en Meta un negocio de Dallas–Fort Worth, una nueva opción del Pixel está por cambiar los números de tu cuenta. Se llama "Medir conversiones en los dispositivos de los clientes" (Measure conversions on customer devices) y, según la prensa especializada, Events Manager la muestra con inicio el 12 de noviembre de 2026. Fuera de la UE y el Reino Unido, esos reportes dicen que viene activada por defecto. Las páginas de ayuda de Meta no indican la fecha, así que confirma lo que ves en tu propia cuenta.',
        },
        {
          kind: 'paragraph',
          text: 'Esto es lo que hace. Cuando alguien compra después de ver tu anuncio, Meta puede emparejar esa compra en el teléfono o la computadora del comprador, usando datos que el cliente ya le dio a tu negocio, como un correo, más datos temporales del dispositivo que no lo identifican. Meta recibe solo el hecho de que hubo una compra y a qué campaña se le da el crédito. En la práctica: tu cuenta de anuncios va a reportar más conversiones que la semana pasada.',
        },
        { kind: 'heading', text: 'Por qué le importa a un negocio de Dallas' },
        {
          kind: 'paragraph',
          text: 'Después del 12 de noviembre, quien anuncia en Meta va a abrir el panel y ver que las conversiones subieron. El anuncio no cambió en nada. **Un número de conversiones más alto tras un cambio de medición es otra forma de contar, no un grupo nuevo de clientes.** Si no lo sabes, puedes subir el presupuesto por un resultado que nunca fue real.',
        },
        {
          kind: 'paragraph',
          text: 'El riesgo pesa más en los negocios de servicios. Una "conversión" en Meta puede ser un formulario, un mensaje o un evento de compra, y ninguno de esos es un trabajo agendado. Contratistas, med spas y restaurantes ya viven con la distancia entre un contacto y un cliente. Nuestro artículo sobre [Anuncios de Servicios Locales que pasan a Performance Max](/blog/local-services-ads-performance-max-dallas) dice lo mismo de Google: la plataforma optimiza lo que tú le digas que cuenta.',
        },
        {
          kind: 'paragraph',
          text: 'Hay además una pregunta más discreta. Los correos de tus clientes son la materia prima de este emparejamiento. Pregúntale a quien administra tu sitio web si tu política de privacidad explica con honestidad cómo se usan esos datos.',
        },
        { kind: 'heading', text: '1. Captura tus números hoy' },
        {
          kind: 'paragraph',
          text: 'Antes del 12 de noviembre, abre el Administrador de anuncios y captura los últimos 30 días: conversiones, costo por resultado y gasto, campaña por campaña. **Sin una foto del "antes", no puedes distinguir una mejora real de un cambio en la forma de contar.** Anota la fecha en la captura.',
        },
        {
          kind: 'paragraph',
          text: 'Hazlo campaña por campaña, no solo con el total de la cuenta. La campaña con más gasto es donde más pesa un cambio en la forma de contar.',
        },
        {
          kind: 'paragraph',
          text: 'Después suma un número que la plataforma no controla: cuántas llamadas, formularios y reservas recibió de verdad tu negocio esas mismas semanas, sacadas de tu registro de llamadas, tu bandeja de entrada y tu calendario.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Si la regla se alarga, el cuarto no creció. Mide el cuarto.',
          src: metaPixelExtraTally,
          alt: 'Una columna de marcas de conteo en índigo con una extensión pálida de línea discontinua encima, junto a una sola moneda naranja sólida de tamaño sin cambio.',
        },
        { kind: 'heading', text: '2. Revisa la opción en Events Manager' },
        {
          kind: 'paragraph',
          text: 'Abre Events Manager, elige tu Pixel y entra a Configuración. Busca "Medir conversiones en los dispositivos de los clientes" y fíjate si está activada y qué fecha de inicio muestra. **Decide a propósito si la dejas encendida, en lugar de dejar que la decida el valor por defecto.** Si tus anuncios los lleva una agencia o un freelancer, pregúntales por escrito qué es esta opción y cuándo la vieron.',
        },
        {
          kind: 'paragraph',
          text: 'Dejarla activada tiene sentido si tus anuncios venden algo en línea y quieres reportes más completos. Apagarla tiene sentido si necesitas comparar el antes y el después sin ruido durante el próximo mes. Las dos son válidas. La única mala respuesta es no saber.',
        },
        { kind: 'heading', text: '3. Juzga los anuncios con tu propia cuenta' },
        {
          kind: 'paragraph',
          text: 'Durante cuatro semanas después del 12 de noviembre, compara las conversiones de Meta con lo que tú puedes comprobar: llamadas, formularios llenos, mensajes atendidos, citas agendadas. **Si el conteo de Meta sube y el tuyo se queda igual, el anuncio no mejoró; lo que se alargó fue la regla.** Juzga el costo por contacto real, no el costo por resultado reportado.',
        },
        {
          kind: 'paragraph',
          text: 'Sé estricto con lo que cuentas. Un mensaje que nadie contestó no es un cliente ganado, y una llamada que cayó al buzón no es una reserva. Cuenta solo lo que alguien de tu negocio atendió, y anota qué pasó con cada uno. Esa pequeña disciplina vale más que cualquier opción dentro de la plataforma de anuncios.',
        },
        {
          kind: 'paragraph',
          text: 'Basta una hoja semanal sencilla: semana, gasto, conversiones según Meta, consultas reales, trabajos o reservas reales. Cinco columnas, diez minutos el viernes. Si todavía no registras las consultas reales, empieza por ahí. Nuestro artículo sobre [llamadas perdidas y trabajos perdidos](/blog/missed-calls-lost-jobs-dfw) muestra dónde suelen esconderse esas fugas.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'La única cuenta que paga la renta es la que puedes nombrar cliente por cliente.',
          src: metaPixelOwnLedger,
          alt: 'Un libro de cuentas sencillo en índigo con una línea de visto naranja, junto a la silueta desvaída de un panel dibujada con línea gris fina.',
        },
        { kind: 'heading', text: '4. Congela las decisiones de presupuesto dos semanas' },
        {
          kind: 'paragraph',
          text: 'No subas ni recortes el gasto con lo que ves en la primera semana. Cualquier cambio en la forma de contar hace difíciles de leer los primeros días. Dos semanas completas de comparación contra tu captura son el mínimo antes de mover dinero. **La decisión de gastar más debe salir de contactos que puedes nombrar, no de una línea que subió.**',
        },
        {
          kind: 'paragraph',
          text: 'Si los números reales mejoran, perfecto: lo sabrás y sabrás por qué. Si no, te ahorraste un aumento de presupuesto que no iba a comprar nada.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'Ignora cualquier correo que presente los números nuevos como un triunfo antes de compararlos con consultas reales. Ignora a quien diga que esta opción hace tus anuncios claramente mejores o claramente peores; nadie puede saberlo todavía para tu cuenta. Y ignora las ganas de rehacer tus campañas esta semana. Es una opción de medición, no un motivo para empezar de cero.',
        },
        {
          kind: 'quote',
          text: 'Un conteo de conversiones que crece porque cambiaste la regla no es crecimiento.',
        },
        {
          kind: 'paragraph',
          text: 'Si no estás seguro de si tus anuncios traen consultas reales o solo conversiones reportadas, empieza con el [Growth Score](/growth-score): gratis, 12 preguntas, cuatro minutos. Si quieres que una persona trace el camino desde el anuncio hasta el trabajo agendado, el [Diagnóstico](/diagnostic) cuesta $297, dura siete días y es una revisión humana con un entregable real. Y cuando el seguimiento tenga que vivir dentro del negocio para siempre, ese es el terreno de nuestros planes de [Systems](/systems).',
        },
      ],
    },
  },
  {
    slug: { en: 'bilingual-customers-one-language-dallas', es: 'clientes-bilingues-web-un-idioma-dallas' },
    title: {
      en: 'Your Dallas customers speak two languages. Your website speaks one.',
      es: 'Tus clientes en Dallas hablan dos idiomas. Tu sitio web habla uno.',
    },
    excerpt: {
      en: 'At the counter you switch languages without thinking. Online, your business only answers in one, and the people searching in the other language never find out you speak theirs. Four fixes a Dallas–Fort Worth owner can make this week, and the report that proves they worked.',
      es: 'En el mostrador cambias de idioma sin pensarlo. En internet, tu negocio responde en uno solo, y quienes buscan en el otro idioma nunca se enteran de que hablas el suyo. Cuatro arreglos que un dueño de Dallas–Fort Worth puede hacer esta semana, y el reporte que prueba que funcionaron.',
    },
    category: 'web-conversion',
    publishedAt: '2026-11-12',
    readingTime: { en: '6 min read', es: '6 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'clarity',
    coverImage: bilingualSiteCover,
    coverAlt: {
      en: 'Two overlapping translucent circles, one indigo and one orange, with a single narrow pale doorway shape that opens into only the indigo circle.',
      es: 'Dos círculos translúcidos superpuestos, uno índigo y uno naranja, con una sola puerta estrecha y pálida que da únicamente al círculo índigo.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Bilingual Customers, One-Language Site: Dallas | Astratta',
      es: 'Clientes bilingües, web en un idioma: Dallas | Astratta',
    },
    metaDescription: {
      en: 'A Dallas business that serves customers in two languages but posts in only one misses every search in the other. Four fixes for this week, and how to measure.',
      es: 'Un negocio de Dallas que atiende en dos idiomas pero publica en uno solo se pierde las búsquedas del otro. Cuatro arreglos para esta semana y cómo medirlos.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Here is how owners describe it: “I serve every kind of customer in person, but online I only seem to reach one kind.” In Dallas–Fort Worth this is ordinary. The Census Bureau’s QuickFacts puts roughly four in ten Dallas County residents age five and older speaking a language other than English at home (American Community Survey, 2020–2024).',
        },
        {
          kind: 'paragraph',
          text: 'Picture a taquería whose English-speaking regulars only found it by walking past. Or a med spa whose front desk takes Spanish calls all day while every page of the website is in English. Or a used-car lot whose Instagram is entirely in Spanish, while many of the people on the lot ask their questions in English.',
        },
        {
          kind: 'paragraph',
          text: 'It showed up in three of our recent audits of DFW businesses, ours included. In every case the business already worked in two languages. Only its online presence didn’t.',
        },
        { kind: 'heading', text: 'What actually causes it' },
        {
          kind: 'paragraph',
          text: 'It isn’t the algorithm, and it isn’t that the other group “doesn’t use social media.” Search engines and platforms match people to content in the language they search in. **If nothing you publish is written in a language, you don’t exist for the people who search in it.** Someone typing “tacos cerca de mí” or “lash extensions near me” is matched with pages and profiles that use those words.',
        },
        {
          kind: 'paragraph',
          text: 'A translate button doesn’t solve it either. A widget that swaps the words inside a visitor’s browser usually leaves search engines with one page in one language. Google’s own documentation says it identifies a page’s language from the visible content, so the words have to be on the page, written for real.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'One open door is a choice. A second door, in a second language, is an invitation.',
          src: bilingualSiteSecondDoor,
          alt: 'Two identical narrow doorway outlines side by side on a pale field; the left one glows indigo, the right one is newly opened with a soft orange light spilling out.',
        },
        { kind: 'heading', text: '1. Write down the questions you already answer in the other language' },
        {
          kind: 'paragraph',
          text: 'Before you translate anything, spend one week listening. Keep a note on your phone and, every time a customer asks something in your second language, write the question down word for word: at the counter, on the phone, in DMs. **Your customers have already written your second-language copy for you; you just haven’t been recording it.**',
        },
        {
          kind: 'paragraph',
          text: 'By Friday you will have ten to twenty questions. They are usually the same handful: price, hours, whether you take walk-ins, where to park, whether someone there speaks their language. That list is your raw material for every step below, and it is better than any translation, because it uses the words your customers actually use.',
        },
        { kind: 'heading', text: '2. Put both languages where people decide' },
        {
          kind: 'paragraph',
          text: 'People don’t read your whole website before contacting you. They decide in three places: your Instagram or TikTok bio, your Google Business Profile, and the button next to your phone number. **Each of those three places needs one line in each language, not a second account.**',
        },
        {
          kind: 'paragraph',
          text: 'Rewrite your bio so it says what you do and where, in both languages, in two short lines. In Google Business Profile, the description allows up to 750 characters; write the main paragraph in your primary language and a shorter one in the second, using the exact words from your list. Then add a plain line next to your contact button: “Se habla español” or “We speak English,” whichever is true for your team. If you haven’t checked that your bio link works, our post on [the link in your bio](/blog/link-in-bio-no-inquiries-dallas) covers that first.',
        },
        { kind: 'heading', text: '3. Add a real second-language section to your website' },
        {
          kind: 'paragraph',
          text: 'You don’t need a second website. You need one page, or one clearly labeled section, written in the second language and answering the questions from step one. **One honest page that answers ten real questions does more than a whole site run through a translation tool.**',
        },
        {
          kind: 'paragraph',
          text: 'On Wix, Squarespace or WordPress this is a normal new page: give it a title in the second language, add your services, your price range or starting price, your hours, your address and how to book. Link to it from your main menu with the language name written in that language: “Español,” not “Spanish.” Have someone who speaks the language natively read it once before it goes live.',
        },
        {
          kind: 'paragraph',
          text: 'This is the same logic as our post on [websites that make a business look like it sells one thing](/blog/website-shows-one-service-dallas): whatever isn’t on the page doesn’t exist for the visitor.',
        },
        { kind: 'heading', text: '4. Give a share of your videos to the second language' },
        {
          kind: 'paragraph',
          text: 'Your content doesn’t need to be half and half. Start with one video in every four, or even one in ten, in the second language. **The point isn’t to switch audiences; it’s to send a signal that the second audience is welcome.** Use the questions from step one as topics: “Where do I park?” answered in thirty seconds, in Spanish or in English, is a complete video.',
        },
        {
          kind: 'paragraph',
          text: 'Always add captions in the language you speak in the video. Many people watch with the sound off, and captions put the words where the platform can read them.',
        },
        { kind: 'heading', text: 'How to measure it' },
        {
          kind: 'paragraph',
          text: 'Pick the date you finish step three and write it down. Then check two free reports once a month. **The number that matters is how many searches in your second language find you, not how many followers you gain.**',
        },
        {
          kind: 'paragraph',
          text: 'First, Google Business Profile: open your profile, go to Performance, and look at the searches breakdown, which lists the terms people used to find you. Count how many are in your second language.',
        },
        {
          kind: 'paragraph',
          text: 'Second, if your website is connected to Google Search Console, open Performance, then Search results, and filter Queries by a common word in that language, such as “cerca” or “near.” Write down impressions and clicks for those queries. Compare the month before your change with the two months after. Search changes are slow; give it eight weeks before you judge it.',
        },
        {
          kind: 'paragraph',
          text: 'Add one count that no platform owns: how many messages or calls per week arrive in the second language. You already started that note in step one. Keep it going.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Count the searches that find you in the second language. That number moves before the followers do.',
          src: bilingualSiteQueryCount,
          alt: 'A row of small indigo dots on a pale field, with a short orange cluster beginning to gather at one end of the row.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t paste your whole site into a translation tool and publish it unread; **a page with wrong prices or odd phrasing costs more trust than having no page.** Don’t create a second Instagram or Facebook account for the other language; you split your followers and your reviews in two.',
        },
        {
          kind: 'paragraph',
          text: 'Don’t translate your business name or change your address format between languages; your name, address and phone should look identical everywhere. And don’t promise service in a language nobody on your team speaks. The first unanswered call ends that customer.',
        },
        {
          kind: 'quote',
          text: 'Your business already speaks two languages. Make sure the internet hears both.',
        },
        {
          kind: 'paragraph',
          text: 'If you want to see where your online presence is losing people, start with the [Growth Score](/growth-score): free, 12 questions, four minutes. If you want a person to go through your website, your Google profile and your social accounts in both languages, the [Diagnostic](/diagnostic) is a $297, seven-day human review with a real deliverable. And when the fix needs a website built for two languages from the start, that is what [Foundation](/foundation) is for.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Así lo cuentan los dueños: “En persona atiendo a todo tipo de clientes, pero en internet parece que solo llego a uno.” En Dallas–Fort Worth esto es lo normal. Según QuickFacts de la Oficina del Censo, cerca de cuatro de cada diez residentes del condado de Dallas de cinco años o más hablan en casa un idioma distinto del inglés (American Community Survey, 2020–2024).',
        },
        {
          kind: 'paragraph',
          text: 'Piensa en una taquería a la que sus clientes que hablan inglés solo llegaron por pasar enfrente. O en un med spa cuya recepción contesta llamadas en español todo el día mientras cada página del sitio está en inglés. O en un lote de autos usados con un Instagram completamente en español, mientras mucha de la gente que llega pregunta en inglés.',
        },
        {
          kind: 'paragraph',
          text: 'Lo encontramos en tres de nuestras auditorías recientes a negocios de DFW, incluida la nuestra. En todos los casos el negocio ya trabajaba en dos idiomas. Lo único que no lo hacía era su presencia en internet.',
        },
        { kind: 'heading', text: 'Qué lo causa de verdad' },
        {
          kind: 'paragraph',
          text: 'No es el algoritmo, y no es que el otro público “no use redes”. Los buscadores y las plataformas conectan a la gente con contenido en el idioma en el que busca. **Si nada de lo que publicas está escrito en un idioma, no existes para quien busca en ese idioma.** Quien escribe “tacos cerca de mí” o “lash extensions near me” recibe páginas y perfiles que usan esas palabras.',
        },
        {
          kind: 'paragraph',
          text: 'Un botón de traducir tampoco lo resuelve. Un widget que cambia las palabras dentro del navegador del visitante suele dejarle al buscador una sola página en un solo idioma. La propia documentación de Google dice que identifica el idioma de una página por el contenido visible, así que las palabras tienen que estar en la página, escritas de verdad.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Una puerta abierta es una opción. Una segunda puerta, en un segundo idioma, es una invitación.',
          src: bilingualSiteSecondDoor,
          alt: 'Dos siluetas de puertas estrechas e idénticas, una junto a otra sobre un fondo claro; la izquierda brilla en índigo y la derecha está recién abierta, con una luz naranja suave que se derrama.',
        },
        { kind: 'heading', text: '1. Anota las preguntas que ya respondes en el otro idioma' },
        {
          kind: 'paragraph',
          text: 'Antes de traducir nada, pasa una semana escuchando. Abre una nota en el teléfono y cada vez que un cliente pregunte algo en tu segundo idioma, apunta la pregunta palabra por palabra: en el mostrador, por teléfono, por mensaje directo. **Tus clientes ya escribieron el texto de tu segundo idioma; solo que no lo estabas anotando.**',
        },
        {
          kind: 'paragraph',
          text: 'Para el viernes tendrás entre diez y veinte preguntas. Casi siempre son las mismas: precio, horario, si atiendes sin cita, dónde estacionarse, si alguien ahí habla su idioma. Esa lista es la materia prima de todo lo que sigue, y vale más que cualquier traducción, porque usa las palabras que de verdad usan tus clientes.',
        },
        { kind: 'heading', text: '2. Pon los dos idiomas donde la gente decide' },
        {
          kind: 'paragraph',
          text: 'Nadie lee tu sitio completo antes de escribirte. La gente decide en tres lugares: la bio de Instagram o TikTok, tu Perfil de Negocio de Google y el botón junto a tu teléfono. **Cada uno de esos tres lugares necesita una línea en cada idioma, no una segunda cuenta.**',
        },
        {
          kind: 'paragraph',
          text: 'Reescribe tu bio para que diga qué haces y dónde, en los dos idiomas, en dos líneas cortas. En el Perfil de Negocio de Google, la descripción admite hasta 750 caracteres: escribe el párrafo principal en tu idioma principal y uno más corto en el segundo, con las palabras exactas de tu lista. Después agrega una línea sencilla junto al botón de contacto: “Se habla español” o “We speak English”, la que sea cierta para tu equipo. Si no has comprobado que el enlace de tu bio funciona, nuestro artículo sobre [el enlace en tu bio](/blog/link-in-bio-no-inquiries-dallas) va primero.',
        },
        { kind: 'heading', text: '3. Agrega a tu sitio una sección real en el segundo idioma' },
        {
          kind: 'paragraph',
          text: 'No necesitas un segundo sitio web. Necesitas una página, o una sección bien marcada, escrita en el segundo idioma y que responda las preguntas del paso uno. **Una página honesta que responde diez preguntas reales rinde más que un sitio entero pasado por un traductor.**',
        },
        {
          kind: 'paragraph',
          text: 'En Wix, Squarespace o WordPress es una página nueva como cualquier otra: ponle un título en el segundo idioma y agrega tus servicios, tu rango de precios o precio de partida, tu horario, tu dirección y cómo reservar. Enlázala desde el menú principal con el nombre del idioma escrito en ese idioma: “English”, no “Inglés”; “Español”, no “Spanish”. Pídele a alguien que hable ese idioma de nacimiento que la lea una vez antes de publicarla.',
        },
        {
          kind: 'paragraph',
          text: 'Es la misma lógica de nuestro artículo sobre [sitios web que hacen parecer que un negocio vende una sola cosa](/blog/website-shows-one-service-dallas): lo que no está en la página no existe para quien la visita.',
        },
        { kind: 'heading', text: '4. Dale al segundo idioma una parte de tus videos' },
        {
          kind: 'paragraph',
          text: 'Tu contenido no tiene que ser mitad y mitad. Empieza con un video de cada cuatro, o incluso uno de cada diez, en el segundo idioma. **No se trata de cambiar de público; se trata de avisarle al segundo público que es bienvenido.** Usa las preguntas del paso uno como temas: “¿Dónde me estaciono?” respondida en treinta segundos, en español o en inglés, ya es un video completo.',
        },
        {
          kind: 'paragraph',
          text: 'Pon siempre subtítulos en el idioma en el que hablas en el video. Mucha gente ve sin sonido, y los subtítulos dejan las palabras donde la plataforma puede leerlas.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Elige la fecha en que terminas el paso tres y anótala. Después revisa dos reportes gratuitos una vez al mes. **El número que importa es cuántas búsquedas en tu segundo idioma te encuentran, no cuántos seguidores ganas.**',
        },
        {
          kind: 'paragraph',
          text: 'Primero, el Perfil de Negocio de Google: abre tu perfil, entra a Rendimiento y mira el desglose de búsquedas, que muestra los términos con los que la gente te encontró. Cuenta cuántos están en tu segundo idioma.',
        },
        {
          kind: 'paragraph',
          text: 'Segundo, si tu sitio está conectado a Google Search Console, abre Rendimiento, luego Resultados de búsqueda, y filtra las Consultas por una palabra común de ese idioma, como “cerca” o “near”. Anota impresiones y clics de esas consultas. Compara el mes anterior al cambio con los dos meses siguientes. La búsqueda cambia despacio: dale ocho semanas antes de juzgar.',
        },
        {
          kind: 'paragraph',
          text: 'Suma una cuenta que ninguna plataforma controla: cuántos mensajes o llamadas por semana llegan en el segundo idioma. Esa nota ya la empezaste en el paso uno. Sigue llevándola.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Cuenta las búsquedas que te encuentran en el segundo idioma. Ese número se mueve antes que los seguidores.',
          src: bilingualSiteQueryCount,
          alt: 'Una fila de pequeños puntos índigo sobre un fondo claro, con un grupo corto de puntos naranja que empieza a juntarse en un extremo.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No pases tu sitio entero por un traductor para publicarlo sin leerlo: **una página con precios equivocados o frases raras cuesta más confianza que no tener página.** No abras una segunda cuenta de Instagram o Facebook para el otro idioma: partes en dos tus seguidores y tus reseñas.',
        },
        {
          kind: 'paragraph',
          text: 'No traduzcas el nombre de tu negocio ni cambies el formato de tu dirección según el idioma: nombre, dirección y teléfono deben verse idénticos en todas partes. Y no prometas atención en un idioma que nadie en tu equipo habla. La primera llamada sin respuesta termina con ese cliente.',
        },
        {
          kind: 'quote',
          text: 'Tu negocio ya habla dos idiomas. Asegúrate de que internet escuche los dos.',
        },
        {
          kind: 'paragraph',
          text: 'Si quieres ver dónde tu presencia en internet está perdiendo gente, empieza con el [Growth Score](/growth-score): gratis, 12 preguntas, cuatro minutos. Si quieres que una persona revise tu sitio, tu perfil de Google y tus redes en los dos idiomas, el [Diagnóstico](/diagnostic) cuesta $297, dura siete días y es una revisión humana con un entregable real. Y cuando el arreglo pide un sitio pensado para dos idiomas desde el principio, para eso está [Foundation](/foundation).',
        },
      ],
    },
  },
  {
    slug: { en: 'adobe-ai-chat-promo-design-dallas', es: 'adobe-chat-ia-diseno-promociones-dallas' },
    title: {
      en: 'Adobe now designs inside Gemini and Claude. What Dallas businesses should do with it',
      es: 'Adobe ya diseña dentro de Gemini y Claude. Qué debe hacer con eso un negocio en Dallas',
    },
    excerpt: {
      en: 'Adobe’s design tools now work inside the AI chats many Dallas–Fort Worth owners already use. A holiday flyer takes minutes. The risk is no longer the cost of design; it is five promos that look like five different businesses.',
      es: 'Las herramientas de diseño de Adobe ya funcionan dentro de los chats de IA que muchos dueños en Dallas–Fort Worth usan a diario. Un flyer de temporada sale en minutos. El riesgo ya no es lo que cuesta diseñar, sino cinco promociones que parecen de cinco negocios distintos.',
    },
    category: 'design',
    publishedAt: '2026-11-24',
    readingTime: { en: '5 min read', es: '5 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'insight',
    coverImage: adobeChatCover,
    coverAlt: {
      en: 'Small tiles in slightly different shades of orange drifting apart on the left, passing through a thin indigo frame in the center and leaving on the right aligned in one tidy row, all the same orange.',
      es: 'Pequeños mosaicos en tonos de naranja ligeramente distintos que se dispersan a la izquierda, atraviesan un marco índigo delgado en el centro y salen a la derecha alineados en una sola fila ordenada, todos del mismo naranja.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Adobe in Gemini and Claude: A Dallas Promo Guide | Astratta',
      es: 'Adobe en Gemini y Claude: guía para Dallas | Astratta',
    },
    metaDescription: {
      en: 'Adobe’s tools now work inside Gemini and Claude, so a Dallas business can make a holiday flyer in minutes. Three steps to keep every promo on brand this week.',
      es: 'Adobe ya funciona dentro de Gemini y Claude, y un negocio en Dallas puede hacer su flyer de temporada en minutos. Tres pasos para que cada pieza siga tu marca.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'On September 24, Adobe put its design tools inside two AI assistants that many Dallas–Fort Worth owners already keep open on their phones. A new connector brings tools from Photoshop, Lightroom, Express and Firefly into Google Gemini, and Adobe says it is available on every Gemini plan.',
        },
        {
          kind: 'paragraph',
          text: 'Adobe’s plugin for Claude now reaches more than 80 tools across Acrobat, Express, Photoshop, Illustrator and others, and adds an editor where you change a design’s images, text, colors and fonts one layer at a time. Per Adobe, guests can use the Claude plugin without an Adobe account; signing in unlocks the full experience. In plain terms: the holiday flyer, the menu update and the Instagram graphic can now be made by typing what you want into a chat.',
        },
        { kind: 'heading', text: 'Why it matters in Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'The timing is the point. Thanksgiving is Thursday, Black Friday is Friday and Small Business Saturday is November 28. For a restaurant in Oak Cliff or a contractor in Frisco, this is the week the promo has to go out, and the week nobody has time to wait for a design to come back.',
        },
        {
          kind: 'paragraph',
          text: 'But making the flyer was never the hard part. **The bottleneck just moved from making the piece to deciding what it says and how it should look.** When anyone on the team can produce a graphic in two minutes, you end up with five graphics in five styles: one orange on the window sign, another on Instagram, a different font on the menu, a logo stretched to fit.',
        },
        {
          kind: 'paragraph',
          text: 'Each piece looks fine on its own. Together they look like five businesses. A customer who sees your post on Tuesday and your sign on Saturday should recognize the same place without reading the name, and pieces that don’t match make every impression start from zero.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Five pieces made in five minutes only help if they look like one business.',
          src: adobeChatFiveStyles,
          alt: 'Five small rounded shapes scattered on a pale field, each a slightly different shade and size, with only one of them outlined in the exact brand orange.',
        },
        { kind: 'heading', text: 'What to do this week' },
        {
          kind: 'paragraph',
          text: 'Three steps, in this order. None of them needs a designer, and the first one is the one most owners skip.',
        },
        { kind: 'heading', text: '1. Write a one-page brand sheet before you open the chat' },
        {
          kind: 'paragraph',
          text: 'Put four things on one page: your logo file (the original, not a screenshot), your two brand colors as hex codes, the one or two fonts you use, and three words for how the business should feel. If you don’t know your hex codes, ask whoever built your website or printed your last sign.',
        },
        {
          kind: 'paragraph',
          text: '**Paste that sheet into the chat before every design request.** An AI assistant follows the instructions it gets. If you don’t give it your rules, it makes up its own, and it will make up different ones every time you ask.',
        },
        {
          kind: 'paragraph',
          text: 'Save the sheet as a note on your phone and share it with everyone who posts for the business. It takes an hour to write once, and it ends the argument about which orange is the right one every time after that.',
        },
        { kind: 'heading', text: '2. Write the offer before you design anything' },
        {
          kind: 'paragraph',
          text: 'A good-looking flyer with a vague offer is still a vague offer. Write the promotion in one sentence first: what it is, who it is for, when it ends and what the customer should do next. Something like “gift cards with a bonus through Sunday, buy at the counter or online.”',
        },
        {
          kind: 'paragraph',
          text: '**If you can’t say the offer in one sentence, no tool will design it into clarity.** Once you have the sentence, give it to the AI word for word and tell it not to rewrite it. The chat’s job is the layout, not the deal.',
        },
        {
          kind: 'paragraph',
          text: 'Then check the dates and the fine print yourself. Give an AI a vague instruction and it may write “ends Monday” on a promo that ends Sunday, and the customer at your counter will hold you to whatever the flyer says.',
        },
        { kind: 'heading', text: '3. Make one master piece, then ask for versions' },
        {
          kind: 'paragraph',
          text: 'Get one design right first, usually the Instagram post, because it is the piece most people will see. Use the layer editor to fix the details: replace the stock image with a real photo of your place, correct the color, cut the text down. **Versions of one approved piece stay consistent; five fresh requests don’t.**',
        },
        {
          kind: 'paragraph',
          text: 'Then ask for that same design resized as a story, a printed flyer and a post for your Google Business Profile. Before anything goes out, look at it on your phone at arm’s length. If your name and the offer aren’t readable in two seconds, simplify.',
        },
        {
          kind: 'paragraph',
          text: 'Use real photos of your food, your crew or your finished work wherever you can. A generated picture of a dish you don’t serve, or a kitchen you didn’t remodel, is a promise the customer will check in person.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Approve one piece. Everything else is a copy of it, not a new idea.',
          src: adobeChatMasterVersions,
          alt: 'One solid orange rectangle at the center of a pale field, with three smaller indigo outlines of different proportions around it, each repeating the same simple inner layout.',
        },
        { kind: 'heading', text: 'What to ignore' },
        {
          kind: 'paragraph',
          text: 'Ignore the claim that this replaces having a brand. These tools are very good at following rules and have no way of knowing what yours should be. A business without defined colors, fonts and voice will simply produce inconsistency faster.',
        },
        {
          kind: 'paragraph',
          text: 'Ignore the urge to generate twenty options. **More options is how the week disappears; one approved direction is how the promo actually ships.** Pick one, fix it, publish it.',
        },
        {
          kind: 'paragraph',
          text: 'And ignore the opposite worry, that using AI for a flyer is cutting corners. Your customers don’t care who moved the text box. They care whether the offer is clear and whether the place looks like the one they remember.',
        },
        {
          kind: 'quote',
          text: 'The software made the flyer free. It didn’t make the decisions free.',
        },
        {
          kind: 'paragraph',
          text: 'If you want to see where your online presence is losing people, the [Growth Score](/growth-score) is free: 12 questions, four minutes. When the brand sheet itself has never been defined, building it properly is what [Foundation](/foundation) is for. And if you want a person to review your brand, your website and your profiles together, the [Diagnostic](/diagnostic) is a $297, seven-day human review with a real deliverable.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'El 24 de septiembre, Adobe metió sus herramientas de diseño en dos asistentes de IA que muchos dueños de negocio en Dallas–Fort Worth ya tienen abiertos en el teléfono. Un nuevo conector lleva herramientas de Photoshop, Lightroom, Express y Firefly a Google Gemini, y según Adobe está disponible en todos los planes de Gemini.',
        },
        {
          kind: 'paragraph',
          text: 'El plugin de Adobe para Claude ahora llega a más de 80 herramientas de Acrobat, Express, Photoshop, Illustrator y otras, y suma un editor donde cambias las imágenes, el texto, los colores y las tipografías de un diseño capa por capa. Según Adobe, el plugin de Claude se puede usar como invitado, sin cuenta de Adobe; al iniciar sesión se desbloquea todo. En la práctica: el flyer de temporada, el cambio de menú y el post de Instagram ya se pueden hacer escribiendo en un chat lo que quieres.',
        },
        { kind: 'heading', text: 'Por qué importa en Dallas–Fort Worth' },
        {
          kind: 'paragraph',
          text: 'El momento lo explica todo. Thanksgiving es el jueves, Black Friday el viernes y Small Business Saturday el 28 de noviembre. Para un restaurante en Oak Cliff o un contratista en Frisco, esta es la semana en que la promoción tiene que salir, y la semana en que nadie puede esperar a que le devuelvan un diseño.',
        },
        {
          kind: 'paragraph',
          text: 'Pero hacer el flyer nunca fue lo difícil. **El cuello de botella pasó de producir la pieza a decidir qué dice y cómo se ve.** Cuando cualquiera del equipo puede sacar un gráfico en dos minutos, terminas con cinco gráficos en cinco estilos: un naranja en el letrero de la vitrina, otro en Instagram, otra tipografía en el menú y un logo estirado para que quepa.',
        },
        {
          kind: 'paragraph',
          text: 'Cada pieza, por separado, se ve bien. Juntas parecen de cinco negocios distintos. Quien ve tu post el martes y tu letrero el sábado debería reconocer el lugar sin leer el nombre; si las piezas no coinciden, cada impresión empieza de cero.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Cinco piezas hechas en cinco minutos solo sirven si parecen de un mismo negocio.',
          src: adobeChatFiveStyles,
          alt: 'Cinco formas redondeadas pequeñas dispersas sobre un fondo claro, cada una de un tono y tamaño ligeramente distinto; solo una lleva el contorno en el naranja exacto de la marca.',
        },
        { kind: 'heading', text: 'Qué hacer esta semana' },
        {
          kind: 'paragraph',
          text: 'Tres pasos, en este orden. Ninguno requiere diseñador, y el primero es justo el que casi todos los dueños se saltan.',
        },
        { kind: 'heading', text: '1. Arma una hoja de marca antes de abrir el chat' },
        {
          kind: 'paragraph',
          text: 'Pon cuatro cosas en una sola página: el archivo de tu logo (el original, no una captura de pantalla), tus dos colores de marca en código hexadecimal, la tipografía o las dos que usas, y tres palabras sobre cómo debe sentirse el negocio. Si no sabes tus códigos de color, pídeselos a quien hizo tu sitio web o imprimió tu último letrero.',
        },
        {
          kind: 'paragraph',
          text: '**Pega esa hoja en el chat antes de cada pedido de diseño.** Un asistente de IA hace lo que se le indica. Si no le das tus reglas, se inventa las suyas, y cada vez que le pidas algo se va a inventar otras.',
        },
        {
          kind: 'paragraph',
          text: 'Guarda la hoja como nota en el teléfono y compártela con todos los que publican por el negocio. Escribirla toma una hora una sola vez, y se acaba para siempre la discusión sobre cuál es el naranja correcto.',
        },
        { kind: 'heading', text: '2. Escribe la oferta antes de diseñar' },
        {
          kind: 'paragraph',
          text: 'Un flyer bonito con una oferta confusa sigue siendo una oferta confusa. Primero escribe la promoción en una frase: qué es, para quién, cuándo termina y qué tiene que hacer el cliente. Algo como “tarjetas de regalo con bono hasta el domingo, cómpralas en el mostrador o en línea”.',
        },
        {
          kind: 'paragraph',
          text: '**Si no puedes decir la oferta en una frase, ninguna herramienta la va a volver clara con diseño.** Cuando tengas la frase, dásela a la IA tal cual y pídele que no la reescriba. Al chat le toca el diseño, no el trato.',
        },
        {
          kind: 'paragraph',
          text: 'Después revisa tú mismo las fechas y la letra pequeña. Con una instrucción vaga, la IA puede poner “termina el lunes” en una promoción que termina el domingo, y el cliente en tu mostrador te va a exigir lo que diga el flyer.',
        },
        { kind: 'heading', text: '3. Haz una pieza maestra y luego pide versiones' },
        {
          kind: 'paragraph',
          text: 'Deja una pieza perfecta primero, normalmente el post de Instagram, porque es la que más gente va a ver. Usa el editor por capas para afinar: cambia la imagen genérica por una foto real de tu local, corrige el color, recorta el texto. **Las versiones de una pieza aprobada se mantienen consistentes; cinco pedidos desde cero, no.**',
        },
        {
          kind: 'paragraph',
          text: 'Después pide ese mismo diseño en formato de historia, de flyer impreso y de publicación para tu Perfil de Negocio de Google. Antes de publicar, míralo en el teléfono con el brazo estirado. Si tu nombre y la oferta no se leen en dos segundos, simplifica.',
        },
        {
          kind: 'paragraph',
          text: 'Usa fotos reales de tu comida, de tu equipo o de tus trabajos terminados siempre que puedas. Una imagen generada de un plato que no sirves, o de una cocina que no remodelaste, es una promesa que el cliente va a comprobar en persona.',
        },
        {
          kind: 'image',
          variant: 'checklist',
          caption: 'Aprueba una pieza. Todo lo demás es una copia de esa, no una idea nueva.',
          src: adobeChatMasterVersions,
          alt: 'Un rectángulo naranja sólido en el centro de un fondo claro, rodeado de tres contornos índigo más pequeños de proporciones distintas, cada uno repitiendo el mismo diseño interior sencillo.',
        },
        { kind: 'heading', text: 'Qué ignorar' },
        {
          kind: 'paragraph',
          text: 'Ignora la idea de que esto reemplaza tener una marca. Estas herramientas siguen reglas muy bien, pero no tienen forma de saber cuáles deberían ser las tuyas. Un negocio sin colores, tipografía ni tono definidos solo va a producir inconsistencia más rápido.',
        },
        {
          kind: 'paragraph',
          text: 'Ignora las ganas de generar veinte opciones. **Más opciones es como se pierde la semana; una dirección aprobada es como la promoción sale de verdad.** Elige una, ajústala, publícala.',
        },
        {
          kind: 'paragraph',
          text: 'E ignora también el miedo contrario, que usar IA para un flyer sea hacer trampa. A tus clientes no les importa quién movió el cuadro de texto. Les importa que la oferta se entienda y que el lugar se vea como el que recuerdan.',
        },
        {
          kind: 'quote',
          text: 'El software volvió gratis el flyer. Las decisiones siguen costando.',
        },
        {
          kind: 'paragraph',
          text: 'Si quieres ver dónde tu presencia en internet está perdiendo gente, el [Growth Score](/growth-score) es gratis: 12 preguntas, cuatro minutos. Cuando la hoja de marca nunca se ha definido, construirla bien es para lo que existe [Foundation](/foundation). Y si quieres que una persona revise tu marca, tu sitio web y tus perfiles en conjunto, el [Diagnóstico](/diagnostic) cuesta $297, dura siete días y es una revisión humana con un entregable real.',
        },
      ],
    },
  },
  {
    slug: { en: 'product-photos-no-reach-dallas', es: 'fotos-de-producto-sin-alcance-dallas' },
    title: {
      en: 'Your product photos look great. Why does nobody in Dallas share them?',
      es: 'Tus fotos de producto se ven bien. ¿Por qué nadie en Dallas las comparte?',
    },
    excerpt: {
      en: 'Hours on clean product shots, and they go nowhere. The quick clip from your phone travels further. Five fixes a Dallas–Fort Worth owner can make without hiring anyone, and the one number that proves they worked.',
      es: 'Horas en fotos limpias de producto, y no llegan a nadie. El video rápido del celular llega más lejos. Cinco arreglos que un dueño de Dallas–Fort Worth puede hacer sin contratar a nadie, y el número que prueba que funcionaron.',
    },
    category: 'design',
    publishedAt: '2026-11-26',
    readingTime: { en: '6 min read', es: '6 min de lectura' },
    coverGradient: 'from-secondary/20 to-primary/20',
    coverVariant: 'insight',
    coverImage: productPhotosCover,
    coverAlt: {
      en: 'A neat grid of identical pale square tiles on a calm field; at one point the grid opens and a soft, irregular orange shape sends gentle ripples out across the tiles.',
      es: 'Una cuadrícula ordenada de baldosas cuadradas, claras e idénticas, sobre un fondo sereno; en un punto la cuadrícula se abre y una forma naranja, suave e irregular, envía ondas leves sobre las baldosas.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Product Photos, No Shares: A Dallas Fix | Astratta',
      es: 'Fotos de producto sin alcance en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Dallas owners: polished product photos get likes but few shares. Five fixes you can do this week to post content people pass along, and how to measure it.',
      es: 'Dueños en Dallas: las fotos de producto pulidas reciben likes y pocos compartidos. Cinco arreglos para esta semana con contenido que se comparte y cómo medirlo.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Here is how owners put it: “I spend hours on beautiful photos of my products, and they go nowhere. Then I post something quick from my phone and it takes off.” We hear it from restaurants, bakeries, boutiques and service businesses in Dallas and across DFW, and it came up in two of our recent audits, ours included.',
        },
        {
          kind: 'paragraph',
          text: 'The pattern was the same both times. The feed worked like a catalog: clean product shots and branded graphics, one after another. The posts that traveled were the rough ones: a person, a process, a moment nobody had planned to film.',
        },
        { kind: 'heading', text: 'What actually causes it' },
        {
          kind: 'paragraph',
          text: 'A product photo answers one question: what does it look like? That is useful on a menu or a product page, where someone is already deciding. In a feed, nobody is deciding yet. **People share people, not catalogs: a post travels when it gives someone a reason to send it to a friend.** A perfect photo of a plate rarely does that. Watching the cook flip it, or hearing the owner explain why the sauce takes two days, sometimes does.',
        },
        {
          kind: 'paragraph',
          text: 'The platforms reward the same thing. Instagram has said publicly since 2022 that its ranking tries to value original content more, and a polished graphic built from a template looks like everyone else’s. A shaky clip of your own kitchen can only come from you.',
        },
        {
          kind: 'paragraph',
          text: 'We saw the human version work with Perreando HotDog, a Venezuelan food truck in Dallas. The content showed the food being made, the Venezuelan identity behind it and the late-night crowd, not just finished hot dogs. In 90 days it reached 292,000 views across TikTok, Instagram and Facebook with $0 in ad spend, and customers started showing up at the truck saying they had seen it on TikTok.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'A catalog stands still. A process moves, and moving things get passed along.',
          src: productPhotosStillCatalog,
          alt: 'A row of identical polished indigo squares, evenly spaced and motionless, above a single loose orange curve that crosses the pale field.',
        },
        { kind: 'heading', text: '1. Sort your last 20 posts into two piles' },
        {
          kind: 'paragraph',
          text: 'Open your Instagram or TikTok profile and scroll back through your last 20 posts. Put each one in a pile: product only (a photo or graphic with no person in it), or people and process (a face, hands at work, a customer, your team). A note on your phone with two columns is enough.',
        },
        {
          kind: 'paragraph',
          text: 'Next to each post, write down its shares. On Instagram, tap the post, then View insights; on TikTok, open the video’s analytics. **Your last 20 posts already tell you what your audience wants more of; you just haven’t sorted them.** If the second pile is short but holds your best numbers, you have your answer.',
        },
        { kind: 'heading', text: '2. Film the process, not the result' },
        {
          kind: 'paragraph',
          text: 'Pick one thing your business does every day that customers never see: dough being folded, a floor being leveled, a dress being steamed, a car being detailed. Film 20 to 40 seconds of it on your phone, with the original sound. Trim the start and the end, and post it. No music, no text template, no filter.',
        },
        {
          kind: 'paragraph',
          text: '**The process is the part only your business has; the finished product looks like everyone else’s.** If a clip feels too ordinary to post, that is usually a sign it’s the right one. What is routine to you is new to the person watching.',
        },
        { kind: 'heading', text: '3. Put one face on camera, saying one sentence' },
        {
          kind: 'paragraph',
          text: 'You don’t need to become a presenter. Have the owner or one team member look at the camera for five seconds and say one sentence about what they are doing: “This is the dough we start every morning at six, and here’s why.” Then cut to the work.',
        },
        {
          kind: 'paragraph',
          text: '**A recognizable face turns a business into someone people can recommend by name.** Use the same person often enough that viewers start to recognize them. Record five of these openings in one sitting and you have a week of them.',
        },
        { kind: 'heading', text: '4. Let real customers into the frame, with permission' },
        {
          kind: 'paragraph',
          text: 'The most convincing person in any video is a customer nobody paid to be there. When a regular is clearly happy, with the first bite, the finished kitchen, the new haircut, ask: “Can I film your reaction for our page?” Post it only if they say yes, and never film children without a parent’s clear permission.',
        },
        {
          kind: 'paragraph',
          text: '**A real customer’s reaction does what no caption can: it shows a stranger what it feels like to buy from you.** Keep it short and unscripted. Don’t ask them to say anything in particular; the honest reaction is the point.',
        },
        { kind: 'heading', text: '5. Batch one hour a week' },
        {
          kind: 'paragraph',
          text: 'Inspiration is unreliable, so make it a slot on the calendar. Block one hour a week at a time when the work is visible: the prep before opening, a job in progress, the Saturday rush. Film five or six short clips in that hour and post them across the week.',
        },
        {
          kind: 'paragraph',
          text: 'Keep your product photos. **Product photos belong where people decide; people belong in the feed.** Put the photos on your website, your menu and your Google Business Profile, where a clean shot earns its keep. If your Google profile still points nowhere, our post on [the missing website link](/blog/gbp-missing-website-link-dallas) is a ten-minute fix.',
        },
        { kind: 'heading', text: 'How to measure it' },
        {
          kind: 'paragraph',
          text: 'Ignore likes for this. **The number that matters is shares per post, because every share puts your business in front of someone who doesn’t follow you yet.** Write down the average shares of your product-only pile from step one. That is your baseline.',
        },
        {
          kind: 'paragraph',
          text: 'On Instagram, open each new post’s insights and note two things: shares, and how much of the views came from non-followers. On TikTok, open the video’s analytics and note views and shares. Keep the same two-column note going for four weeks, then compare the averages of the two piles.',
        },
        {
          kind: 'paragraph',
          text: 'Four weeks is the minimum. One video that takes off, or one that flops, tells you nothing. A month of posts in each pile tells you which way to lean.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'A share carries you past your own followers. Count that, not the likes.',
          src: productPhotosShareRipple,
          alt: 'A small orange dot at the center of a pale field sends out concentric rings that reach and light up a few scattered indigo dots far beyond its first circle.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t delete your product photos or stop taking them; they still do their job on the menu and the website. Don’t buy lights, a gimbal or a new phone before you have posted ten process clips; **the first problem is never the camera.**',
        },
        {
          kind: 'paragraph',
          text: 'Don’t copy a trending dance that has nothing to do with your business; views from people who will never buy from you don’t pay the rent. Don’t film customers or employees who haven’t agreed to it. And don’t judge the new approach on its first week.',
        },
        {
          kind: 'quote',
          text: 'Your product photo shows what you sell. Your process shows why anyone should buy it from you.',
        },
        {
          kind: 'paragraph',
          text: 'If you run a [restaurant](/industries/restaurants) or any business where the work happens in front of you, start with step one this week. If you want to know where else your online presence is losing people, the [Growth Score](/growth-score) is free: 12 questions, four minutes. If you want a person to go through your social accounts, your website and your Google profile and tell you what to fix first, the [Diagnostic](/diagnostic) is a $297, seven-day human review with a real deliverable.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Así lo cuentan los dueños: “Le dedico horas a fotos bonitas de mis productos y no llegan a nadie. Luego subo algo rápido del celular y explota.” Lo oímos de restaurantes, panaderías, boutiques y negocios de servicios en Dallas y todo DFW, y apareció en dos de nuestras auditorías recientes, incluida la nuestra.',
        },
        {
          kind: 'paragraph',
          text: 'Las dos veces el patrón fue el mismo. El feed funcionaba como un catálogo: fotos limpias de producto y gráficos de marca, uno tras otro. Lo que sí viajaba eran las publicaciones sin pulir: una persona, un proceso, un momento que nadie planeó grabar.',
        },
        { kind: 'heading', text: 'Qué lo causa de verdad' },
        {
          kind: 'paragraph',
          text: 'Una foto de producto responde una sola pregunta: ¿cómo se ve? Eso sirve en un menú o en la página de un producto, donde alguien ya está decidiendo. En el feed nadie está decidiendo todavía. **La gente comparte personas, no catálogos: una publicación viaja cuando le da a alguien una razón para mandársela a un amigo.** La foto perfecta de un plato casi nunca la da. Ver al cocinero voltearlo, u oír al dueño explicar por qué la salsa tarda dos días, a veces sí.',
        },
        {
          kind: 'paragraph',
          text: 'Las plataformas premian lo mismo. Instagram dice públicamente desde 2022 que su sistema de clasificación busca valorar más el contenido original, y un gráfico pulido hecho con plantilla se parece al de todos los demás. Un video movido de tu propia cocina solo puede venir de ti.',
        },
        {
          kind: 'paragraph',
          text: 'Lo vimos funcionar con Perreando HotDog, un food truck venezolano en Dallas. El contenido mostraba la comida mientras se preparaba, la identidad venezolana detrás y el ambiente de madrugada, no solo hot dogs terminados. En 90 días llegó a 292,000 vistas entre TikTok, Instagram y Facebook con $0 en anuncios, y empezaron a llegar clientes al food truck diciendo que lo habían visto en TikTok.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Un catálogo se queda quieto. Un proceso se mueve, y lo que se mueve se comparte.',
          src: productPhotosStillCatalog,
          alt: 'Una fila de cuadrados índigo pulidos e idénticos, separados por igual y sin movimiento, sobre una sola curva naranja suelta que cruza el fondo claro.',
        },
        { kind: 'heading', text: '1. Separa tus últimas 20 publicaciones en dos grupos' },
        {
          kind: 'paragraph',
          text: 'Abre tu perfil de Instagram o TikTok y revisa tus últimas 20 publicaciones. Pon cada una en un grupo: solo producto (una foto o un gráfico sin ninguna persona), o personas y proceso (una cara, unas manos trabajando, un cliente, tu equipo). Basta una nota en el teléfono con dos columnas.',
        },
        {
          kind: 'paragraph',
          text: 'Al lado de cada publicación, anota cuántas veces se compartió. En Instagram, toca la publicación y luego Ver estadísticas; en TikTok, abre las estadísticas del video. **Tus últimas 20 publicaciones ya te dicen qué quiere ver más tu público; solo falta ordenarlas.** Si el segundo grupo es corto pero tiene tus mejores números, ahí está tu respuesta.',
        },
        { kind: 'heading', text: '2. Graba el proceso, no el resultado' },
        {
          kind: 'paragraph',
          text: 'Elige algo que tu negocio hace todos los días y que el cliente nunca ve: la masa mientras se amasa, un piso mientras se nivela, un vestido mientras se plancha, un carro mientras se detalla. Grábalo de 20 a 40 segundos con el celular y con el sonido original. Corta el principio y el final, y publícalo. Sin música, sin plantilla de texto, sin filtro.',
        },
        {
          kind: 'paragraph',
          text: '**El proceso es lo único que solo tiene tu negocio; el producto terminado se parece al de todos.** Si un video te parece demasiado común para publicarlo, suele ser señal de que es el correcto. Lo que para ti es rutina, para quien lo ve es nuevo.',
        },
        { kind: 'heading', text: '3. Pon una cara frente a la cámara, diciendo una sola frase' },
        {
          kind: 'paragraph',
          text: 'No tienes que volverte presentador. Que el dueño o alguien del equipo mire a la cámara cinco segundos y diga una frase sobre lo que está haciendo: “Esta es la masa que empezamos todos los días a las seis, y te cuento por qué.” Después, corta al trabajo.',
        },
        {
          kind: 'paragraph',
          text: '**Una cara conocida convierte a un negocio en alguien a quien la gente puede recomendar por su nombre.** Usa a la misma persona lo bastante seguido como para que la reconozcan. Graba cinco de estas entradas de una sola vez y tienes las de toda la semana.',
        },
        { kind: 'heading', text: '4. Deja entrar a clientes reales, con permiso' },
        {
          kind: 'paragraph',
          text: 'La persona más convincente en cualquier video es un cliente al que nadie le pagó por estar ahí. Cuando un cliente de siempre está claramente contento, con el primer bocado, la cocina terminada, el corte nuevo, pregúntale: “¿Puedo grabar tu reacción para nuestra página?” Publícalo solo si dice que sí, y nunca grabes a menores sin el permiso claro de sus padres.',
        },
        {
          kind: 'paragraph',
          text: '**La reacción de un cliente real hace lo que ningún texto logra: le muestra a un desconocido cómo se siente comprarte.** Que sea corta y sin guion. No le pidas que diga nada en particular; la reacción honesta es lo que vale.',
        },
        { kind: 'heading', text: '5. Graba en bloque una hora a la semana' },
        {
          kind: 'paragraph',
          text: 'La inspiración no es confiable, así que conviértela en un espacio fijo en el calendario. Aparta una hora a la semana en un momento en que el trabajo se vea: la preparación antes de abrir, un trabajo a medias, el corre-corre del sábado. Graba cinco o seis videos cortos en esa hora y publícalos a lo largo de la semana.',
        },
        {
          kind: 'paragraph',
          text: 'Quédate con tus fotos de producto. **Las fotos de producto van donde la gente decide; las personas van en el feed.** Ponlas en tu sitio web, en tu menú y en tu Perfil de Negocio de Google, donde una foto limpia sí rinde. Si tu perfil de Google todavía no lleva a ningún lado, nuestro artículo sobre [el enlace al sitio web que falta](/blog/gbp-missing-website-link-dallas) se arregla en diez minutos.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'Aquí olvídate de los likes. **El número que importa son los compartidos por publicación, porque cada compartido pone tu negocio frente a alguien que todavía no te sigue.** Anota el promedio de compartidos de tu grupo de solo producto del paso uno. Ese es tu punto de partida.',
        },
        {
          kind: 'paragraph',
          text: 'En Instagram, abre las estadísticas de cada publicación nueva y anota dos cosas: los compartidos y qué parte de las visualizaciones vino de no seguidores. En TikTok, abre las estadísticas del video y anota visualizaciones y compartidos. Sigue con la misma nota de dos columnas durante cuatro semanas y luego compara los promedios de los dos grupos.',
        },
        {
          kind: 'paragraph',
          text: 'Cuatro semanas es lo mínimo. Un video que explota, o uno que no llega a nadie, no te dice nada. Un mes de publicaciones en cada grupo te dice hacia dónde inclinarte.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Un compartido te lleva más allá de tus propios seguidores. Cuenta eso, no los likes.',
          src: productPhotosShareRipple,
          alt: 'Un pequeño punto naranja en el centro de un fondo claro emite anillos concéntricos que alcanzan e iluminan algunos puntos índigo dispersos, lejos de su primer círculo.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No borres tus fotos de producto ni dejes de tomarlas: siguen haciendo su trabajo en el menú y en el sitio web. No compres luces, estabilizador ni un teléfono nuevo antes de haber publicado diez videos de proceso: **el primer problema nunca es la cámara.**',
        },
        {
          kind: 'paragraph',
          text: 'No copies un baile de moda que no tiene nada que ver con tu negocio: las vistas de gente que nunca te va a comprar no pagan la renta. No grabes a clientes ni a empleados que no hayan aceptado. Y no juzgues el cambio en su primera semana.',
        },
        {
          kind: 'quote',
          text: 'Tu foto de producto muestra lo que vendes. Tu proceso muestra por qué alguien debería comprártelo a ti.',
        },
        {
          kind: 'paragraph',
          text: 'Si tienes un [restaurante](/industries/restaurants) o cualquier negocio donde el trabajo pasa frente a ti, empieza esta semana con el paso uno. Si quieres saber dónde más está perdiendo gente tu presencia en internet, el [Growth Score](/growth-score) es gratis: 12 preguntas, cuatro minutos. Si quieres que una persona revise tus redes, tu sitio web y tu perfil de Google y te diga qué arreglar primero, el [Diagnóstico](/diagnostic) cuesta $297, dura siete días y es una revisión humana con un entregable real.',
        },
      ],
    },
  },
  {
    slug: { en: 'old-domain-template-site-dallas', es: 'dominio-viejo-sitio-plantilla-dallas' },
    title: {
      en: 'Two websites, zero sales: the old domain holding back your Dallas business',
      es: 'Dos sitios web, cero ventas: el dominio viejo que frena tu negocio en Dallas',
    },
    excerpt: {
      en: 'You paid for a website that brings in nothing, and an old one of yours is still online. Five fixes a Dallas–Fort Worth owner can make without hiring anyone, and the Search Console number that proves they worked.',
      es: 'Pagaste por un sitio web que no trae nada, y uno viejo tuyo sigue en internet. Cinco arreglos que un dueño de Dallas–Fort Worth puede hacer sin contratar a nadie, y el número de Search Console que prueba que funcionaron.',
    },
    category: 'web-conversion',
    publishedAt: '2026-12-17',
    readingTime: { en: '6 min read', es: '6 min de lectura' },
    coverGradient: 'from-primary/20 to-secondary/20',
    coverVariant: 'clarity',
    coverImage: oldDomainCover,
    coverAlt: {
      en: 'Two identical pale doorways stand side by side on a calm field; one fades into a faint outline while a soft orange path bends away from it and runs into the other, which glows warmly.',
      es: 'Dos puertas claras e idénticas, una junto a la otra, sobre un fondo sereno; una se desvanece en un contorno tenue mientras un camino naranja suave se aparta de ella y entra en la otra, que brilla con calidez.',
    },
    author: 'hisbelis',
    metaTitle: {
      en: 'Old Domain, Template Site, No Sales in Dallas | Astratta',
      es: 'Dominio viejo y sitio de plantilla en Dallas | Astratta',
    },
    metaDescription: {
      en: 'Dallas owners: an old domain still online and a template site split your traffic. Five fixes to make this week without an agency, and the number that proves it.',
      es: 'Dueños en Dallas: un dominio viejo activo y un sitio de plantilla dividen tus visitas. Cinco arreglos para esta semana sin agencia y el número que lo comprueba.',
    },
    body: {
      en: [
        {
          kind: 'paragraph',
          text: 'Here is how owners put it: “I paid for a website and it brings in nothing. It looks like every other site in my industry, and somewhere out there is an old page of mine I can’t even log into anymore.” We hear it from contractors, retailers and service businesses in Dallas and across DFW, and it showed up in two of our recent audits.',
        },
        {
          kind: 'paragraph',
          text: 'Both times the problem had two halves. The current site was built on a generic template: stock photos, a headline that could belong to any company in any city. And an older site, on a different domain, was still live, still indexed by Google and still showing old information.',
        },
        { kind: 'heading', text: 'What actually causes it' },
        {
          kind: 'paragraph',
          text: 'A forgotten domain splits your business in two. Google finds two sites with the same name, the same phone and similar services, and has to guess which one is the real business. Old links, old directory listings and years of history stay attached to the old address, while the new site starts close to zero.',
        },
        {
          kind: 'paragraph',
          text: '**Two half-websites compete with each other, and the customer sometimes lands on the wrong half.** That is the one with last year’s prices, a phone number nobody answers or a service you stopped offering. They don’t call to ask which site is current. They call the next business on the list.',
        },
        {
          kind: 'paragraph',
          text: 'The template causes the other half. When the main image is a stock photo of a handshake and the headline says “Quality service you can trust”, nothing on the page tells a visitor that this is a real business in Garland or Oak Cliff. People decide in seconds whether a site belongs to someone real, and stock photos answer that question the wrong way.',
        },
        {
          kind: 'paragraph',
          text: 'None of this needs a new website to start fixing. Most of it is settings you already have, or can get back.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Two doors to the same business split the visits. One address keeps all of them.',
          src: oldDomainOneAddress,
          alt: 'Two pale arches on a calm field, one fading to a dotted outline, with a single orange line that leaves it and flows into the other arch, which is solid and lit.',
        },
        { kind: 'heading', text: '1. Find every domain and site that carries your name' },
        {
          kind: 'paragraph',
          text: 'Open a private tab on your phone and search your business name, then your name plus Dallas. Scroll two pages and write down every website that is yours or looks like it. Then search your phone number in quotes; old sites often appear that way.',
        },
        {
          kind: 'paragraph',
          text: 'Next, find where your domains were bought. Search your email, including old inboxes, for receipts from GoDaddy, Namecheap, Squarespace, Wix or Google Domains. **You can’t fix a domain you don’t know you own, so the list comes before anything else.** If someone else registered it and you can’t log in, contact the registrar with proof of ownership to recover the account.',
        },
        { kind: 'heading', text: '2. Point the old domain at the real one, permanently' },
        {
          kind: 'paragraph',
          text: 'In the registrar account that holds the old domain, look for “Forwarding” or “Domain forwarding”. Enter the address of the site you use today and choose the permanent option, usually labeled 301. If the old site still lives on a builder like Wix or Squarespace, unpublish it there first, then set the forward.',
        },
        {
          kind: 'paragraph',
          text: 'A permanent redirect tells Google the move is for good, so the history of the old address passes to the new one instead of competing with it. **Don’t let the old domain expire to save a few dollars a year; anyone can buy it and keep your name.** Google’s own site-move guide recommends keeping redirects in place as long as possible, generally at least a year. Renew it and leave the forward on.',
        },
        { kind: 'heading', text: '3. Tell Google the address changed' },
        {
          kind: 'paragraph',
          text: 'If you can, add both domains to Google Search Console, which is free, and verify each one through its registrar. Then open the old domain’s property, go to Settings and use the Change of Address tool to point it at the new site. It only works once the redirect from step two is live.',
        },
        {
          kind: 'paragraph',
          text: '**The redirect moves visitors; the Change of Address tool tells Google to move its records too.** It doesn’t make the old pages vanish overnight, but it speeds up the switch. If you can’t verify the old domain, skip this step; the redirect alone still does most of the work.',
        },
        { kind: 'heading', text: '4. Update every link to the one domain that stays' },
        {
          kind: 'paragraph',
          text: 'Now make sure every road leads to the same place. Check the website field on your Google Business Profile, Instagram, Facebook, TikTok, Yelp, Nextdoor and any directory you’re listed in. Add your email signature, your invoices and your printed materials the next time you reorder them.',
        },
        {
          kind: 'paragraph',
          text: '**Every link still pointing at the old address makes the redirect do work it shouldn’t have to.** Replace the old domain everywhere you can edit it yourself. If your Google profile has no website link at all, our post on [the missing website link](/blog/gbp-missing-website-link-dallas) walks through that ten-minute fix.',
        },
        { kind: 'heading', text: '5. Swap stock photos for real ones from your business' },
        {
          kind: 'paragraph',
          text: 'Go through your site page by page and mark every image you didn’t take. A quick test: search the main photo with Google Lens. If it shows up on dozens of other sites, it says nothing about yours. Replace each one with a phone photo of your team, your location, your work or your product, shot in daylight.',
        },
        {
          kind: 'paragraph',
          text: '**A real photo proves what a stock image can’t: that this business exists, here, with these people.** You don’t need a photographer to start. Clean the lens, shoot horizontally for wide banners and keep the background simple. One honest photo of your crew on a job does more than a polished picture of strangers shaking hands.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'A template looks like everyone. Your own photos make it look like you.',
          src: oldDomainRealFingerprint,
          alt: 'A grid of identical pale indigo squares on a calm field, with one square replaced by a warm orange shape that carries a soft, irregular fingerprint-like texture.',
        },
        { kind: 'heading', text: 'How to measure it' },
        {
          kind: 'paragraph',
          text: 'The number to watch is branded search in Google Search Console: impressions and clicks for searches that include your business name. Open the current domain’s property, go to Performance, then Search results. Add a Query filter that contains your business name and compare the last 28 days with the previous period.',
        },
        {
          kind: 'paragraph',
          text: '**When the old domain stops competing, the clicks for your own name should land on the site you actually control.** Check it every two weeks for two months. As a second check, search site: followed by your old domain in Google; the number of old pages listed should shrink as Google processes the redirect. Write down the date of each change so you can match it to the chart.',
        },
        { kind: 'heading', text: 'What not to do' },
        {
          kind: 'paragraph',
          text: 'Don’t delete the old domain or let it lapse; redirect it and renew it. Don’t pay for a full redesign before you have done these five steps; **a new template on top of a split business is the same problem with a fresh coat of paint.**',
        },
        {
          kind: 'paragraph',
          text: 'Don’t copy a competitor’s text to replace your template copy; it makes you look more like everyone else, not less. Don’t use AI-generated photos of people who don’t work for you. And don’t change ten things in one day, then guess which one worked.',
        },
        {
          kind: 'quote',
          text: 'A website that could belong to anyone ends up working for no one.',
        },
        {
          kind: 'paragraph',
          text: 'If you run a [home improvement business](/industries/home-improvement) or any business where the work is easy to photograph, start with step one this week. If you want to know where else your online presence is losing people, the [Growth Score](/growth-score) is free: 12 questions, four minutes. If you want a person to go through your domains, your website and your Google profile and tell you what to fix first, the [Diagnostic](/diagnostic) is a $297, seven-day human review with a real deliverable.',
        },
      ],
      es: [
        {
          kind: 'paragraph',
          text: 'Así lo cuentan los dueños: “Pagué por un sitio web y no me trae nada. Se ve igual que todos los de mi rubro, y por ahí anda una página vieja mía a la que ya ni puedo entrar.” Lo oímos de contratistas, tiendas y negocios de servicios en Dallas y todo DFW, y apareció en dos de nuestras auditorías recientes.',
        },
        {
          kind: 'paragraph',
          text: 'Las dos veces el problema tenía dos mitades. El sitio actual estaba hecho sobre una plantilla genérica: fotos de banco de imágenes y un título que le servía a cualquier empresa de cualquier ciudad. Y un sitio más viejo, en otro dominio, seguía activo, seguía apareciendo en Google y seguía mostrando información vieja.',
        },
        { kind: 'heading', text: 'Qué lo causa de verdad' },
        {
          kind: 'paragraph',
          text: 'Un dominio olvidado parte tu negocio en dos. Google encuentra dos sitios con el mismo nombre, el mismo teléfono y servicios parecidos, y tiene que adivinar cuál es el negocio de verdad. Los enlaces viejos, los listados en directorios y años de historia se quedan pegados a la dirección vieja, mientras el sitio nuevo arranca casi de cero.',
        },
        {
          kind: 'paragraph',
          text: '**Dos medios sitios compiten entre sí, y a veces el cliente cae en la mitad equivocada.** Esa es la que tiene los precios del año pasado, un teléfono que nadie contesta o un servicio que ya no ofreces. El cliente no llama a preguntar cuál sitio es el bueno. Llama al siguiente negocio de la lista.',
        },
        {
          kind: 'paragraph',
          text: 'La plantilla causa la otra mitad. Cuando la imagen principal es una foto de banco de dos personas dándose la mano y el título dice “Servicio de calidad en el que puedes confiar”, nada en la página le dice al visitante que este es un negocio real en Garland o en Oak Cliff. La gente decide en segundos si un sitio es de alguien real, y las fotos de banco responden esa pregunta al revés.',
        },
        {
          kind: 'paragraph',
          text: 'Nada de esto necesita un sitio nuevo para empezar a arreglarse. Casi todo son ajustes a los que ya tienes acceso, o que puedes recuperar.',
        },
        {
          kind: 'image',
          variant: 'clarity',
          caption: 'Dos puertas al mismo negocio dividen las visitas. Una sola dirección se queda con todas.',
          src: oldDomainOneAddress,
          alt: 'Dos arcos claros sobre un fondo sereno, uno desvaneciéndose en un contorno punteado, con una sola línea naranja que sale de él y fluye hacia el otro arco, sólido e iluminado.',
        },
        { kind: 'heading', text: '1. Encuentra todos los dominios y sitios que llevan tu nombre' },
        {
          kind: 'paragraph',
          text: 'Abre una pestaña privada en el celular y busca el nombre de tu negocio, y luego el nombre más Dallas. Revisa dos páginas de resultados y anota cada sitio que sea tuyo o lo parezca. Después busca tu número de teléfono entre comillas; los sitios viejos suelen aparecer así.',
        },
        {
          kind: 'paragraph',
          text: 'Luego averigua dónde se compraron tus dominios. Busca en tu correo, incluidos los buzones viejos, recibos de GoDaddy, Namecheap, Squarespace, Wix o Google Domains. **No puedes arreglar un dominio que no sabes que tienes, así que la lista va antes que todo.** Si lo registró otra persona y no puedes entrar, contacta al registrador con prueba de que el negocio es tuyo para recuperar la cuenta.',
        },
        { kind: 'heading', text: '2. Manda el dominio viejo al bueno, de forma permanente' },
        {
          kind: 'paragraph',
          text: 'En la cuenta del registrador donde está el dominio viejo, busca “Reenvío” o “Redirección de dominio” (a veces aparece como “Forwarding”). Escribe la dirección del sitio que usas hoy y elige la opción permanente, casi siempre marcada como 301. Si el sitio viejo todavía vive en Wix o Squarespace, despublícalo ahí primero y después activa el reenvío.',
        },
        {
          kind: 'paragraph',
          text: 'Una redirección permanente le dice a Google que el cambio es definitivo, así que la historia de la dirección vieja pasa a la nueva en vez de competir con ella. **No dejes vencer el dominio viejo por ahorrarte unos dólares al año: cualquiera puede comprarlo y quedarse con tu nombre.** La propia guía de Google para mudar un sitio recomienda mantener las redirecciones todo el tiempo posible, en general al menos un año. Renuévalo y deja el reenvío activo.',
        },
        { kind: 'heading', text: '3. Avísale a Google que cambiaste de dirección' },
        {
          kind: 'paragraph',
          text: 'Si puedes, agrega los dos dominios a Google Search Console, que es gratis, y verifica cada uno desde su registrador. Luego abre la propiedad del dominio viejo, entra a Configuración y usa la herramienta de Cambio de dirección para apuntarla al sitio nuevo. Solo funciona cuando la redirección del paso dos ya está activa.',
        },
        {
          kind: 'paragraph',
          text: '**La redirección mueve a los visitantes; la herramienta de Cambio de dirección le pide a Google que mueva también sus registros.** No hace desaparecer las páginas viejas de un día para otro, pero acelera el cambio. Si no puedes verificar el dominio viejo, sáltate este paso: la redirección sola ya hace casi todo el trabajo.',
        },
        { kind: 'heading', text: '4. Cambia todos los enlaces al único dominio que se queda' },
        {
          kind: 'paragraph',
          text: 'Ahora asegúrate de que todos los caminos lleven al mismo lugar. Revisa el campo de sitio web en tu Perfil de Negocio de Google, Instagram, Facebook, TikTok, Yelp, Nextdoor y cualquier directorio donde aparezcas. Suma tu firma de correo, tus facturas y tu material impreso la próxima vez que lo mandes a hacer.',
        },
        {
          kind: 'paragraph',
          text: '**Cada enlace que todavía apunta a la dirección vieja obliga a la redirección a hacer un trabajo que no le toca.** Cambia el dominio viejo en todo lo que puedas editar tú mismo. Si tu perfil de Google ni siquiera tiene enlace al sitio web, nuestro artículo sobre [el enlace al sitio web que falta](/blog/gbp-missing-website-link-dallas) explica ese arreglo de diez minutos.',
        },
        { kind: 'heading', text: '5. Cambia las fotos de banco por fotos reales de tu negocio' },
        {
          kind: 'paragraph',
          text: 'Recorre tu sitio página por página y marca cada imagen que no tomaste tú. Una prueba rápida: busca la foto principal con Google Lens. Si aparece en decenas de sitios, no dice nada del tuyo. Reemplaza cada una con una foto de celular de tu equipo, tu local, tu trabajo o tu producto, tomada con luz de día.',
        },
        {
          kind: 'paragraph',
          text: '**Una foto real prueba lo que ninguna foto de banco puede: que este negocio existe, aquí, con estas personas.** No necesitas un fotógrafo para empezar. Limpia el lente, toma las fotos en horizontal para los banners anchos y busca un fondo sencillo. Una foto honesta de tu equipo en plena obra hace más que una imagen pulida de desconocidos dándose la mano.',
        },
        {
          kind: 'image',
          variant: 'insight',
          caption: 'Una plantilla se parece a todos. Tus propias fotos hacen que se parezca a ti.',
          src: oldDomainRealFingerprint,
          alt: 'Una cuadrícula de cuadrados índigo claros e idénticos sobre un fondo sereno, con un cuadrado reemplazado por una forma naranja cálida con una textura suave e irregular, parecida a una huella digital.',
        },
        { kind: 'heading', text: 'Cómo se mide' },
        {
          kind: 'paragraph',
          text: 'El número que tienes que mirar son las búsquedas de marca en Google Search Console: impresiones y clics de búsquedas que incluyen el nombre de tu negocio. Abre la propiedad del dominio actual, entra a Rendimiento y luego a Resultados de búsqueda. Agrega un filtro de Consulta que contenga el nombre de tu negocio y compara los últimos 28 días con el periodo anterior.',
        },
        {
          kind: 'paragraph',
          text: '**Cuando el dominio viejo deja de competir, los clics por tu propio nombre deberían llegar al sitio que tú controlas.** Revísalo cada dos semanas durante dos meses. Como segunda prueba, busca en Google site: seguido de tu dominio viejo; la cantidad de páginas viejas que aparecen debería bajar a medida que Google procesa la redirección. Anota la fecha de cada cambio para compararla con la gráfica.',
        },
        { kind: 'heading', text: 'Qué no hacer' },
        {
          kind: 'paragraph',
          text: 'No borres el dominio viejo ni lo dejes vencer: redirígelo y renuévalo. No pagues un rediseño completo antes de haber hecho estos cinco pasos: **una plantilla nueva encima de un negocio partido en dos es el mismo problema con otra mano de pintura.**',
        },
        {
          kind: 'paragraph',
          text: 'No copies el texto de un competidor para reemplazar el de la plantilla: te hace parecer más igual a todos, no menos. No uses fotos hechas con IA de personas que no trabajan contigo. Y no cambies diez cosas en un solo día para después adivinar cuál funcionó.',
        },
        {
          kind: 'quote',
          text: 'Un sitio web que podría ser de cualquiera termina trabajando para nadie.',
        },
        {
          kind: 'paragraph',
          text: 'Si tienes un [negocio de remodelación](/industries/home-improvement) o cualquier negocio donde el trabajo se puede fotografiar, empieza esta semana con el paso uno. Si quieres saber dónde más está perdiendo gente tu presencia en internet, el [Growth Score](/growth-score) es gratis: 12 preguntas, cuatro minutos. Si quieres que una persona revise tus dominios, tu sitio web y tu perfil de Google y te diga qué arreglar primero, el [Diagnóstico](/diagnostic) cuesta $297, dura siete días y es una revisión humana con un entregable real.',
        },
      ],
    },
  },
]
