/** @type {import("next").NextConfig} */

export const siteUrl = (process.env.PORTFOLIO_SITE_URL || "https://emanuelaraujo.com.br").replace(/\/$/, "");

/** Texts that changed address. The old links keep working. */
const moved = [
  ["/projetos/servidor-aplicacoes-credfaz", "/projetos/servidor-de-aplicacoes-interno"],
  ["/projetos/servidor-aplicacoes-credfaz-en", "/projetos/servidor-de-aplicacoes-interno-en"],
];

export default {
  env: { NEXT_PUBLIC_PORTFOLIO_SITE_URL: siteUrl },
  reactStrictMode: true,
  // The site has several root layouts (one per route group); a whole-document 404 needs this.
  experimental: { globalNotFound: true },
  redirects: async () => [
    ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
    // The earlier site moved under /portifolio when the scrolled take became the front door.
    { source: "/pt", destination: "/portifolio/pt", permanent: false },
  ],
};
