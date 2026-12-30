<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Portfolio architecture
- Keep shareable content in separate TanStack leaf routes and keep /projects as an Outlet layout, so case studies and gallery resolve independently.
- Reuse project data and HTML/CSS illustrative mockups from shared modules; concept descriptions must not imply completed client work.
- Store original uploaded media in Lovable asset pointers; render the original PDF with browser-loaded PDF.js and download it explicitly through a browser blob rather than triggering download on preview.
- Keep WebGL libraries browser-loaded and destroy effects offscreen or on unmount; Canvas effects run only while visible.
- Contact prepares a mailto draft without a sending service; connecting verified email delivery is required before adding a sent-success state.
- Use native sticky positioning with resize-measured offsets for homepage slide-over panels, grouping the creative statements so scrolling remains reversible without hijacking input.
