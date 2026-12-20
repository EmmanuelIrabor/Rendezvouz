export const ROUTES = {
    home: "/",
    about: "/about",
    services: "/services",
    projects: "/projects",
    editorial: "/editorial",
    apply: "/apply",
    charters: "/charters",
} as const;

export type RouteKey = keyof typeof ROUTES;

export const NAV_LINKS: { label: string; href: string }[] = [
    { label: "Manifesto & About", href: ROUTES.about },
    { label: "Curated Services", href: ROUTES.services },
    { label: "Archive & Projects", href: ROUTES.projects },
    { label: "Editorial & Dispatch", href: ROUTES.editorial },
];