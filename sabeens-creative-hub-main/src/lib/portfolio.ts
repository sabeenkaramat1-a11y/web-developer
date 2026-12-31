
export const education = [
  { year: 'Training', title: 'Web Development', place: 'Arfa Kareem Technology Incubator' },
  { year: '2023', title: 'Matric with Biology', place: 'Pataloid Higher Secondary School' },
  { year: '2025', title: 'ICS with Physics', place: 'Pataloid Higher Secondary College' },
  { year: '2026–Present', title: 'BS International Relations', place: 'Government Graduate College' },
];

export const projects = [
  { slug: 'hadi-sweets', title: 'Hadi Sweets — Local Business Website', subtitle: 'A real sweet & breakfast shop in Lahore, live on Google. The client was very happy with this website.', category: 'Client Work', badge: 'LIVE CLIENT PROJECT', image: '/projects/hadi-sweets.webp', url: 'https://hadi-sweet.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Give a real neighbourhood sweet shop a welcoming online home where customers can see the menu, find the location and order quickly.', problem: 'Local customers needed a simple way to check the menu, timings and location, and to call or message the shop directly.', features: ['Menu highlights with a moving item strip', 'One-tap Call and WhatsApp ordering', 'Location, owners and gallery sections'] },
  { slug: 'tempesta-supercar', title: 'Tempesta — Supercar Showcase', subtitle: 'A cinematic, performance-driven car experience.', category: 'Websites', badge: 'LIVE PROJECT', image: '/projects/tempesta-supercar.webp', url: 'https://lamberginni-website.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Build a bold, premium showcase that presents a supercar with luxury-brand presence.', problem: 'Luxury products need a mood and pace that feels as refined as the product itself.', features: ['Full-screen cinematic hero', 'Bold editorial typography', 'Smooth, performance-themed sections'] },
  { slug: 'spice-arena', title: 'Spice Arena — Restaurant Website', subtitle: 'Royal dining, from spice to memory.', category: 'Websites', badge: 'LIVE PROJECT', image: '/projects/spice-arena.webp', url: 'https://spice-arena.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Create an inviting restaurant website that communicates a royal dining atmosphere.', problem: 'A restaurant’s website must spark appetite and make the menu and experience easy to explore.', features: ['Atmospheric food-first visuals', 'Menu and dining experience sections', 'Responsive layout for mobile guests'] },
  { slug: 'velora-beauty', title: 'Velora — Beauty E-commerce Store', subtitle: 'Clean beauty, real results.', category: 'E-commerce', badge: 'LIVE PROJECT', image: '/projects/velora-beauty.webp', url: 'https://beauty-e-commerce-pi.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Design a soft, elegant online store for a clean-beauty skincare brand.', problem: 'Shoppers need to discover products quickly while trusting the brand’s look and feel.', features: ['Product-first storefront', 'Gentle, brand-led visual style', 'Clear shopping interactions'] },
  { slug: 'personal-portfolio', title: 'Personal Developer Portfolio', subtitle: 'A little personality. A lot of possibility.', category: 'Portfolio', badge: 'LIVE PROJECT', image: '/projects/personal-portfolio.webp', url: 'https://my-portfolio-beta-wine-42.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Present my identity, skills and work through a cohesive personal website.', problem: 'A portfolio needs to show both personality and useful information without distraction.', features: ['Personal introduction', 'Skills and projects sections', 'Responsive, accessible layout'] },
  { slug: 'congratulations-letter', title: 'Congratulations — Tribute Page', subtitle: 'A heartfelt greeting page for a respected teacher.', category: 'Websites', badge: 'LIVE PROJECT', image: '/projects/congratulations-letter.webp', url: 'https://congragulations-areeha-nadeem.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Celebrate an achievement with a warm, festive web page.', problem: 'A simple message can feel flat without presentation.', features: ['Festive hero design', 'Personal letter section', 'Music control'] },
  { slug: 'birthday-surprise', title: 'Birthday Surprise — Interactive Greeting', subtitle: 'A playful birthday page with an interactive surprise.', category: 'Websites', badge: 'LIVE PROJECT', image: '/projects/birthday-surprise.webp', url: 'https://sir-awais.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Turn a birthday wish into an interactive experience.', problem: 'Ordinary greeting messages are easy to forget.', features: ['Celebration visuals', 'Interactive buttons', 'Warm themed design'] },
  { slug: 'bebold-store', title: 'BeBold — Online Store', subtitle: 'A bold shopping experience for fashion, beauty and more.', category: 'E-commerce', badge: 'LIVE PROJECT', image: '/projects/bebold-store.webp', url: 'https://bebold-e-commerce.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Create a confident, easy to browse online store.', problem: 'Shoppers need clear categories and quick paths to products.', features: ['Category navigation', 'Strong hero section', 'Cart and wishlist icons'] },
  { slug: 'skyline-weather', title: 'Skyline — Weather App', subtitle: 'Current weather in a calm, clear interface.', category: 'Websites', badge: 'LIVE PROJECT', image: '/projects/skyline-weather.webp', url: 'https://skyline-weather-orcin.vercel.app/', tags: ['HTML', 'CSS', 'JavaScript'], objective: 'Show weather information at a glance.', problem: 'Weather details can be crowded and hard to scan.', features: ['City search', 'Current conditions', 'Detail cards'] },
];
export type Project = typeof projects[number];
export const projectCategories = ['All', 'Client Work', 'Websites', 'E-commerce', 'Portfolio'];
export function pageHead(title: string, description: string) { return { meta: [{ title: `${title} — Sabeen Karamat` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — Sabeen Karamat` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }

export const internships: { name: string; note: string; url?: string }[] = [
  { name: 'Progree', note: 'Practical frontend work and professional project workflows.', url: 'https://www.linkedin.com/company/progree1/' },
  { name: 'Syntecxhub', note: 'Remote one-month internship in frontend development.', url: 'https://www.syntecxhub.com/' },
  { name: 'HexSoftwares', note: 'Remote frontend development tasks and practical web work.', url: 'https://hexsoftwares.com/' },
  { name: 'Zayan Soft Tech', note: 'Frontend development internship.', url: 'https://zayansofttech.com/' },
  { name: 'Horizon TeachX', note: 'Frontend development internship.', url: 'https://horizontechx.com/' },
];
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
  { name: 'Netvron', about: 'Web tools: site blocking check, media safety and downloaders.', link: 'https://netvron.vercel.app/', images: [
    { src: '/proofs/netvron/home-interface.webp', caption: 'Home interface' },
    { src: '/proofs/netvron/site-check-result.webp', caption: 'Site check result' },
    { src: '/proofs/netvron/image-and-video-safety-page.webp', caption: 'Image and video safety page' },
    { src: '/proofs/netvron/picture-checking.webp', caption: 'Picture checking' },
    { src: '/proofs/netvron/live-check.webp', caption: 'Live check' },
    { src: '/proofs/netvron/video-downloader.webp', caption: 'Video downloader' },
    { src: '/proofs/netvron/thumbnail-downloader.webp', caption: 'Thumbnail downloader' },
    { src: '/proofs/netvron/frame-extractor.webp', caption: 'Frame extractor' },
    { src: '/proofs/netvron/extracted-frames.webp', caption: 'Extracted frames' },
    { src: '/proofs/netvron/lighthouse-scores.webp', caption: 'Lighthouse scores' },
    { src: '/proofs/netvron/performance-metrics.webp', caption: 'Performance metrics' },
    { src: '/proofs/netvron/network-check.webp', caption: 'Network check' },
  ] },
  { name: 'Thinkovia', about: 'A community where students ask coding doubts and share progress.', link: 'https://thinkovia.in/', images: [
    { src: '/proofs/thinkovia/dashboard-after-login.webp', caption: 'Dashboard after login' },
    { src: '/proofs/thinkovia/login-page.webp', caption: 'Login page' },
    { src: '/proofs/thinkovia/create-account-page.webp', caption: 'Create account page' },
    { src: '/proofs/thinkovia/profile-page.webp', caption: 'Profile page' },
    { src: '/proofs/thinkovia/daily-progress.webp', caption: 'Daily progress' },
    { src: '/proofs/thinkovia/finding-ui-needs-changes.webp', caption: 'Finding: UI needs changes' },
    { src: '/proofs/thinkovia/lighthouse-scores.webp', caption: 'Lighthouse scores' },
    { src: '/proofs/thinkovia/lighthouse-metrics.webp', caption: 'Lighthouse metrics' },
    { src: '/proofs/thinkovia/performance-metrics.webp', caption: 'Performance metrics' },
    { src: '/proofs/thinkovia/network-check.webp', caption: 'Network check' },
  ] },
  { name: 'Converter', about: 'An online file converter with ready-made templates.', link: 'https://converter.zndev.online/', images: [
    { src: '/proofs/converter/home-interface.webp', caption: 'Home interface' },
    { src: '/proofs/converter/templates-and-workflow.webp', caption: 'Templates and workflow' },
    { src: '/proofs/converter/lighthouse-run-errors-found.webp', caption: 'Lighthouse run: errors found' },
    { src: '/proofs/converter/lighthouse-metric-errors.webp', caption: 'Lighthouse metric errors' },
    { src: '/proofs/converter/lighthouse-insights.webp', caption: 'Lighthouse insights' },
    { src: '/proofs/converter/lighthouse-diagnostics.webp', caption: 'Lighthouse diagnostics' },
    { src: '/proofs/converter/lighthouse-checks.webp', caption: 'Lighthouse checks' },
    { src: '/proofs/converter/performance-metrics.webp', caption: 'Performance metrics' },
    { src: '/proofs/converter/network-check.webp', caption: 'Network check' },
    { src: '/proofs/converter/sources-inspection.webp', caption: 'Sources inspection' },
    { src: '/proofs/converter/application-storage-check.webp', caption: 'Application storage check' },
  ] },
];
// Add only real feedback from real clients here.
// Each card is Sabeen's own summary. Replace with a client's exact words only when they have sent them.
export const testimonials: { name: string; text: string }[] = [
  { name: 'Gulam Abbas · Hadi Sweets', text: 'I built the live Hadi Sweets website for him, and he was very happy with it.' },
  { name: 'Devil · Site checking', text: 'I checked this client’s website.' },
  { name: 'Zohaib Nawaz · Site checking', text: 'I checked Zohaib Nawaz’s projects, looking at design, function and performance.' },
  { name: 'Noreen Eman · Site checking', text: 'I checked Noreen Eman’s website, reviewing how it looks and works.' },
];
export const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
