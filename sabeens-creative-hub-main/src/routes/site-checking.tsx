import { createFileRoute, Outlet } from '@tanstack/react-router';

// Layout only. The folder list is in site-checking.index.tsx and each folder page is site-checking.$slug.tsx.
export const Route = createFileRoute('/site-checking')({ component: () => <Outlet /> });
