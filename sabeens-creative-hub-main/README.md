# Sabeens Creative Hub

# BUILD A PREMIUM CINEMATIC MULTI-PAGE PORTFOLIO FOR SABEEN KARAMAT

Act as an expert creative director, premium UI/UX designer, motion designer, and senior frontend engineer.

Build a complete, production-quality, multi-page personal portfolio for Sabeen Karamat. This must be an immersive, high-end portfolio experience, not a simple landing page or generic developer template.

The design should combine cinematic 3D visuals, liquid glass, glassmorphism, carefully choreographed animations, premium typography, and polished interactions.

Prioritize visual quality and working functionality. Do not merely describe the website or generate a static mockup.

## 1. PERSONAL DETAILS

Name: Sabeen Karamat
Professional title: Web Developer
Current level: Beginner / Aspiring Freelance Web Developer
Phone: 0321 9562558
Email: sabeenkaramat1@gmail.com

Education:
- 2023: Matric with Biology — Pataloid Higher Secondary School.
- 2025: ICS with Physics — Pataloid Higher Secondary College.
- 2026–Present: BS International Relations — Government Graduate College.

Preserve these details as provided. Do not invent employment history, grades, client results, testimonials, awards, or certifications.

Use my actual uploaded photograph as the main portrait. Use my actual uploaded CV PDF. Never fabricate either asset.

If my photo or CV is unavailable, create a clearly labeled replaceable asset placeholder.

## 2. DESIGN SYSTEM

Create an immersive, futuristic, creative portfolio with a consistent premium visual identity.

Colors:
- Midnight navy: #080B18
- Deep charcoal: #101323
- Electric violet: #8B5CF6
- Bright cyan: #22D3EE
- Soft coral: #FF796C
- White: #F7F8FC

Use violet and cyan as primary accents with occasional coral highlights.

Design requirements:
- Premium dark backgrounds.
- Frosted glass panels with translucent surfaces.
- Liquid-glass-inspired reflections and layered highlights.
- Large editorial typography.
- Sophisticated spacing and alignment.
- Soft gradients and atmospheric lighting.
- Beautifully composed 3D-inspired objects.
- Realistic project mockups.
- Smooth transitions and refined micro-interactions.
- Consistent border radii, shadows, and typography.

The final result must look like a professional digital portfolio designed by a high-end creative studio.

Avoid excessive glow, repetitive cards, clutter, and random animation effects.

## 3. MULTI-PAGE STRUCTURE

Create these real routes or pages:

1. / — Welcome experience and homepage.
2. /projects — Complete projects gallery.
3. /projects/:slug — Individual project case studies.
4. /about — Personal profile and education.
5. /resume — CV preview and download.
6. /contact — Dedicated contact page.

Use the routing approach supported by the project environment.

Shared navigation, footer, design tokens, and reusable project components must remain consistent across pages.

The homepage must display exactly four featured projects, while the full project collection appears on the dedicated projects page.

Do not turn the entire website into a single page with hidden content pretending to be separate pages.

## 4. WELCOME SCREEN

Create a cinematic full-screen welcome experience that appears before the main homepage.

Include:
- Animated Sabeen Karamat wordmark.
- A dimensional liquid-glass sphere or abstract 3D visual.
- Floating particles and subtle atmospheric gradients.
- Elegant text reveal.
- "ENTER PORTFOLIO" button.
- A minimal scroll or exploration hint.

On clicking the button, transition into the homepage using a smooth fade, scale, or masked reveal.

The welcome screen must be visually impressive but short and skippable.

Do not create an unnecessary loading delay. Make the intro keyboard accessible and respect reduced-motion preferences.

Use sessionStorage if needed to prevent the welcome animation from replaying on every navigation.

## 5. HOMEPAGE HERO

Create a two-column desktop hero with my actual profile photograph.

Headline:
"I Build Digital Experiences That Stand Out."

Supporting copy:
"I'm a web developer passionate about creating modern, responsive, and user-friendly websites."

Include:
- Available for freelance projects indicator.
- "Explore My Work" CTA linking to /projects.
- "View My CV" CTA linking to /resume.
- "Let's Work Together" CTA linking to /contact.
- Technology tags for HTML, CSS, and JavaScript.
- My portrait with an elegant glass frame.
- Animated decorative elements around the portrait.
- A Vanta Birds animated background.

The hero should be cinematic, readable, and responsive. Ensure the photograph and text remain prominent above the background effect.

## 6. THREE DISTINCT ANIMATED BACKGROUNDS

Implement three visually distinct background experiences.

A. VANTA BIRDS

Use a compatible Three.js and Vanta.js Birds integration.

Reference setup:

https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js

https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.birds.min.js

Create the Vanta effect on a dedicated hero background element.

Use:
- Mouse interaction on desktop.
- Touch support on mobile.
- A restrained cyan/violet color palette.
- Sensible mobile performance settings.

Initialize only after the target element and required libraries exist. Avoid duplicate initialization. Destroy the instance when appropriate.

Provide a static fallback if WebGL or the CDN is unavailable.

B. ABSTRACT MAGNIFIC-INSPIRED BACKGROUND

Use this visual reference:

https://www.magnific.com/free-vector/hand-drawn-abstract-landing-page_38686636.htm

Create an abstract, dimensional visual inspired by the reference: flowing curves, hand-drawn shapes, colorful gradients, floating forms, and layered movement.

Place this background in a dedicated creative section, such as the featured-work introduction or a digital creativity statement.

The URL is a visual reference, not guaranteed animation code. Recreate the design using CSS, SVG, Canvas, or an appropriate licensed asset. Do not assume the referenced artwork is animated.

C. FIRE-INSPIRED BACKGROUND

Build a separate Canvas-based flame-inspired effect for a dedicated creative section.

Include:
- Rising ember particles.
- Glowing orange, amber, red, and violet accents.
- Soft flame-like gradients.
- Varied particle sizes and speeds.
- Subtle depth and atmospheric movement.

This should resemble refined digital artwork, not cartoon fire.

Make it responsive, optimize particle count on mobile, clean up animation loops, and respect prefers-reduced-motion.

Never run all heavy background effects simultaneously across every section.

## 7. LIQUID GLASS UI

Use liquid-glass-inspired styling for:
- Navigation.
- Welcome controls.
- Hero information panels.
- Project cards.
- Service cards.
- Education timeline.
- CV preview toolbar.
- Contact form.
- Modals and floating controls.

Use translucent surfaces, backdrop-filter blur, fine borders, highlights, subtle reflections, and smooth hover states.

Add graceful fallbacks when backdrop-filter is unavailable.

Maintain strong text contrast and avoid excessive transparency.

## 8. CINEMATIC SCROLL TRANSITIONS

I want a premium scrolling effect where the previous section appears to move behind or recede beneath the next section.

Implement carefully selected combinations of:
- Sticky section panels.
- Scroll-linked scale and opacity changes.
- Subtle upward movement.
- Controlled blur transitions.
- IntersectionObserver-based reveals.
- Staggered text and image entrances.
- Native smooth anchor navigation.

Do not hijack normal scrolling or trap users in a forced presentation.

Use CSS scroll-driven animations where supported and IntersectionObserver fallbacks where needed.

Ensure the website works on touch screens and when reduced motion is enabled.

## 9. EVERY SECTION NEEDS ANIMATION

Welcome:
- Staggered wordmark.
- Orb reveal.
- Smooth transition into the homepage.

Hero:
- Text entrance.
- Portrait reveal.
- Ambient background motion.

About:
- Staggered biography text.
- Animated portrait frame.
- Feature-card reveals.

Services:
- Sequential card entrances.
- Subtle icon animations.

Projects:
- Staggered card reveal.
- Image zoom on hover.
- Refined project detail transitions.

Skills:
- Category reveals.
- Small icon movement.

Education:
- Animated timeline line and markers.
- Sequential timeline entries.

CV:
- Smooth preview opening.
- Animated viewer toolbar.

Contact:
- Form entrance.
- Focus transitions.
- Clear validation states.

Footer:
- Gentle reveal and subtle social-link interactions.

Animations must enhance usability, not interfere with reading or navigation. Content must remain visible if JavaScript fails.

## 10. HOMEPAGE SECTIONS

After the welcome screen, use this order:

1. Navigation.
2. Hero.
3. About preview.
4. Services.
5. Four featured projects.
6. Skills and tools.
7. Education timeline.
8. Creative statement section with abstract animated background.
9. Fire-inspired visual statement section.
10. Contact CTA.
11. Footer.

ABOUT PREVIEW:
Introduce me as an aspiring freelance web developer who is developing skills through practical projects.

SERVICES:
- Website Development.
- Responsive Design.
- Landing Pages.
- Website Improvements.

Only present services that I can genuinely deliver.

FEATURED PROJECTS:
1. E-commerce Website.
2. Analytics Dashboard.
3. Business Landing Page.
4. Personal Portfolio or a project I provide.

Clearly identify practice projects as personal or concept projects. Do not invent client results.

Add a prominent "Explore All Projects" button that links to /projects.

SKILLS:
HTML, CSS, JavaScript, Git, GitHub, VS Code, and other skills only if appropriate.

EDUCATION:
Show all three education entries with the correct dates and institutions.

CREATIVE STATEMENT:
Use the abstract background to present a memorable statement about building meaningful digital experiences.

FIRE SECTION:
Use the fire-inspired background as an artistic transition into the closing call to action. Keep text readable and the section relatively concise.

## 11. DEDICATED PROJECTS PAGE

Build a fully designed /projects page.

Include:
- Large editorial heading: "Selected Work & Experiments".
- Introductory text.
- Responsive project gallery.
- Functional filters: All, Websites, UI Concepts, JavaScript.
- Optional search input.
- Project category labels.
- Technology tags.
- Live demo and GitHub links where available.
- Beautiful image or HTML/CSS mockup previews.
- Empty state when filters produce no results.

Project data should be reusable and easy to update.

Each project should open its own case-study route or page.

## 12. PROJECT CASE STUDIES

Create a reusable project-detail layout.

Each project detail should contain:
- Project title and category.
- Main visual preview.
- Project overview.
- Objective.
- Problem being addressed.
- Design and development approach.
- Key features.
- Technologies used.
- Challenges and lessons learned.
- Additional screenshots where available.
- Live demo link.
- GitHub repository link.
- Previous and next project navigation.
- Contact CTA.

Use real project assets when supplied. Do not fabricate project URLs, testimonials, clients, or numerical outcomes.

## 13. ABOUT PAGE

Create a dedicated /about page.

Include:
- My actual photograph.
- A personal introduction.
- My learning journey.
- My approach to building websites.
- My professional goals.
- An animated education timeline.

Education:

2023 — Matric with Biology
Pataloid Higher Secondary School.

2025 — ICS with Physics
Pataloid Higher Secondary College.

2026–Present — BS International Relations
Government Graduate College.

Use clean typography, carefully controlled motion, and responsive glass panels.

Do not invent extra qualifications or experience.

## 14. CV PAGE — REAL PDF PREVIEW AND DOWNLOAD

Create a dedicated /resume page using my actual uploaded CV PDF.

Use the supplied file as a real asset, for example /assets/cv.pdf, with the correct path for the deployment environment.

Include:
- A premium resume introduction.
- "Preview CV" button.
- "Download CV" button.
- A responsive embedded PDF viewer.
- A preview toolbar with Download PDF, Open in New Tab, and Close.
- Helpful loading and error states.

Required behavior:
1. Preview CV opens the PDF viewer.
2. Download PDF is visible inside the open preview toolbar.
3. The user can explicitly click to download the original PDF.
4. Opening the preview must not automatically trigger a download.
5. The downloaded file should have a descriptive name such as Sabeen-Karamat-CV.pdf.
6. If inline PDF preview fails, provide Open PDF and Download PDF alternatives.
7. Do not fabricate a CV or replace my uploaded PDF with a sample document.

## 15. CONTACT PAGE

Create a separate /contact page.

Include:
- A creative headline: "Let's Build Something Great Together."
- Email: sabeenkaramat1@gmail.com.
- Phone: 0321 9562558.
- Functional mailto and tel links.
- A modern contact form with name, email, project type, optional budget, and message.
- Accessible validation and helpful feedback.
- Social links only when actual profile URLs are supplied.

Do not falsely claim the form has sent a message unless a backend or real form service confirms successful submission.

If no backend is connected, document the required integration and show an honest status message.

## 16. RESPONSIVE REQUIREMENTS

Support:
- 320px mobile phones.
- 375px and larger smartphones.
- Tablets in portrait and landscape.
- Laptops.
- Desktop and large displays.

Use responsive grid layouts, fluid typography, responsive images, appropriate breakpoints, and touch-friendly controls.

Adapt background effects and animations for smaller screens.

Prevent horizontal overflow, clipped text, inaccessible menus, and oversized modals.

## 17. ACCESSIBILITY AND PERFORMANCE

- Semantic HTML.
- Keyboard-accessible controls.
- Proper form labels.
- Visible focus states.
- Accessible modal behavior.
- Reduced-motion support.
- Good color contrast.
- Lazy loading for noncritical images.
- Optimized 3D effects.
- Cleanup of animation instances.
- Graceful fallbacks for missing WebGL or CDN resources.
- Correct page titles and meta descriptions.
- No broken navigation links.
- No console errors.

## 18. IMPLEMENTATION AND DELIVERY

Build the actual website, not just a design description.

If the environment supports preview and direct editing, implement and preview each page.

Start with:
1. Global design system.
2. Shared navigation and footer.
3. Welcome screen and homepage.
4. Background animation components.
5. Projects page and case-study routes.
6. About page.
7. Resume page and real PDF viewer.
8. Contact page.
9. Responsive refinements and testing.

Keep all page designs visually consistent.

Do not leave buttons nonfunctional or important sections incomplete.

If assets are missing, use labeled placeholders and tell me exactly where to replace them.

Finally, verify navigation, project filters, animations, PDF preview/download, responsive behavior, and form handling.

The result must look premium, immersive, and suitable for a real freelance portfolio—not a generic template.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c95dd488-fa43-4db8-a46c-27b16d0bf5f9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
