import hadi from '@/assets/project-hadi.jpg.asset.json';
import lambo from '@/assets/project-lambo.jpg.asset.json';
import spice from '@/assets/project-spice.jpg.asset.json';
import beauty from '@/assets/project-beauty.jpg.asset.json';
import folio from '@/assets/project-portfolio.jpg.asset.json';

export const education = [
  { year: 'Training', title: 'Web Development', place: 'Arfa Kareem Technology Incubator' },
  { year: '2023', title: 'Matric with Biology', place: 'Pataloid Higher Secondary School' },
  { year: '2025', title: 'ICS with Physics', place: 'Pataloid Higher Secondary College' },
  { year: '2026–Present', title: 'BS International Relations', place: 'Government Graduate College' },
];

export const projects = [
  { slug: 'hadi-sweets', title: 'Hadi Sweets — Local Business Website', subtitle: 'A real sweet & breakfast shop in Lahore, live on Google.', category: 'Client Work', badge: 'LIVE CLIENT PROJECT', image: hadi.url, url: 'https://hadi-sweet.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Give a real neighbourhood sweet shop a welcoming online home where customers can see the menu, find the location and order quickly.', problem: 'Local customers needed a simple way to check the menu, timings and location, and to call or message the shop directly.', features: ['Menu highlights with a moving item strip', 'One-tap Call and WhatsApp ordering', 'Location, owners and gallery sections'] },
  { slug: 'tempesta-supercar', title: 'Tempesta — Supercar Showcase', subtitle: 'A cinematic, performance-driven car experience.', category: 'Websites', badge: 'LIVE PROJECT', image: lambo.url, url: 'https://lamberginni-website.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Build a bold, premium showcase that presents a supercar with luxury-brand presence.', problem: 'Luxury products need a mood and pace that feels as refined as the product itself.', features: ['Full-screen cinematic hero', 'Bold editorial typography', 'Smooth, performance-themed sections'] },
  { slug: 'spice-arena', title: 'Spice Arena — Restaurant Website', subtitle: 'Royal dining, from spice to memory.', category: 'Websites', badge: 'LIVE PROJECT', image: spice.url, url: 'https://spice-arena.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Create an inviting restaurant website that communicates a royal dining atmosphere.', problem: 'A restaurant’s website must spark appetite and make the menu and experience easy to explore.', features: ['Atmospheric food-first visuals', 'Menu and dining experience sections', 'Responsive layout for mobile guests'] },
  { slug: 'velora-beauty', title: 'Velora — Beauty E-commerce Store', subtitle: 'Clean beauty, real results.', category: 'E-commerce', badge: 'LIVE PROJECT', image: beauty.url, url: 'https://beauty-e-commerce-pi.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Design a soft, elegant online store for a clean-beauty skincare brand.', problem: 'Shoppers need to discover products quickly while trusting the brand’s look and feel.', features: ['Product-first storefront', 'Gentle, brand-led visual style', 'Clear shopping interactions'] },
  { slug: 'personal-portfolio', title: 'Personal Developer Portfolio', subtitle: 'A little personality. A lot of possibility.', category: 'Portfolio', badge: 'LIVE PROJECT', image: folio.url, url: 'https://my-portfolio-beta-wine-42.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Present my identity, skills and work through a cohesive personal website.', problem: 'A portfolio needs to show both personality and useful information without distraction.', features: ['Personal introduction', 'Skills and projects sections', 'Responsive, accessible layout'] },
];
export type Project = typeof projects[number];
export const projectCategories = ['All', 'Client Work', 'Websites', 'E-commerce', 'Portfolio'];
export function pageHead(title: string, description: string) { return { meta: [{ title: `${title} — Sabeen Karamat` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — Sabeen Karamat` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }

export const internships = ['Progree', 'HexSoftwares', 'Horizon TeachX'];
// Add pictures to public/proofs/ and list them as { src, caption }.
export const siteFolders: { name: string; about: string; link?: string; images: { src: string; caption: string }[] }[] = [
  { name: 'ZN Verse', about: 'An effects website: visitors preview UI effects and copy them into their own sites.', link: 'https://znverse.vercel.app/', images: [
    { src: '/proofs/znverse/home-page-interface.webp', caption: 'Home page interface' },
    { src: '/proofs/znverse/responsiveness-check.webp', caption: 'Responsiveness check' },
    { src: '/proofs/znverse/console-check.webp', caption: 'Console check' },
    { src: '/proofs/znverse/network-check.webp', caption: 'Network check' },
    { src: '/proofs/znverse/performance-metrics.webp', caption: 'Performance metrics' },
    { src: '/proofs/znverse/security-and-https-check.webp', caption: 'Security and HTTPS check' },
    { src: '/proofs/znverse/lighthouse-run-errors-found.webp', caption: 'Lighthouse run: errors found' },
    { src: '/proofs/znverse/lighthouse-insights.webp', caption: 'Lighthouse insights' },
    { src: '/proofs/znverse/lighthouse-diagnostics.webp', caption: 'Lighthouse diagnostics' },
    { src: '/proofs/znverse/lighthouse-metric-errors.webp', caption: 'Lighthouse metric errors' },
    { src: '/proofs/znverse/effects-catalogue.webp', caption: 'Effects catalogue' },
    { src: '/proofs/znverse/live-effect-preview.webp', caption: 'Live effect preview' },
    { src: '/proofs/znverse/copy-code-view.webp', caption: 'Copy code view' },
    { src: '/proofs/znverse/documentation.webp', caption: 'Documentation' },
    { src: '/proofs/znverse/cli-commands-docs.webp', caption: 'CLI commands docs' },
    { src: '/proofs/znverse/about-page.webp', caption: 'About page' },
    { src: '/proofs/znverse/bug-found-google-sign-in-not-working.webp', caption: 'Bug found: Google sign-in not working' },
    { src: '/proofs/znverse/bug-found-github-sign-in-not-working.webp', caption: 'Bug found: GitHub sign-in not working' },
  ] },
  { name: 'ZN Pedia', about: 'A web development learning site with courses and an AI assistant.', link: 'https://znpeida.zndev.online/ur', images: [
    { src: '/proofs/znpedia/home-page.webp', caption: 'Home page' },
    { src: '/proofs/znpedia/course-page.webp', caption: 'Course page' },
    { src: '/proofs/znpedia/ai-assistant-page.webp', caption: 'AI assistant page' },
    { src: '/proofs/znpedia/responsiveness-check.webp', caption: 'Responsiveness check' },
    { src: '/proofs/znpedia/elements-inspection.webp', caption: 'Elements inspection' },
    { src: '/proofs/znpedia/network-check.webp', caption: 'Network check' },
    { src: '/proofs/znpedia/performance-metrics.webp', caption: 'Performance metrics' },
    { src: '/proofs/znpedia/lighthouse-scores.webp', caption: 'Lighthouse scores' },
    { src: '/proofs/znpedia/lighthouse-performance-metrics.webp', caption: 'Lighthouse performance metrics' },
    { src: '/proofs/znpedia/lighthouse-insights-and-diagnostics.webp', caption: 'Lighthouse insights and diagnostics' },
    { src: '/proofs/znpedia/lighthouse-best-practices.webp', caption: 'Lighthouse best practices' },
  ] },
  { name: 'E-commerce Sites', about: 'Online stores: product pages, cart flow and mobile shopping.', images: [] },
  { name: 'Business Sites', about: 'Company websites: clear information, contact forms and trust.', images: [] },
  { name: 'Portfolio Sites', about: 'Personal showcases: layout, galleries and presentation.', images: [] },
  { name: 'Landing Pages', about: 'Campaign pages: speed, buttons and a focused message.', images: [] },
];
// Add only real feedback from real clients here.
export const testimonials: { quote: string; name: string; role: string }[] = [];
