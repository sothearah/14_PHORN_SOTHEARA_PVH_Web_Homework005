/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  // GitHub Pages only serves static files, so export the site as plain HTML/CSS/JS.
  output: "export",
  // The site lives at sothearah.github.io/<repo-name>/, not at the domain root.
  basePath: isGitHubPages ? "/14_PHORN_SOTHEARA_PVH_Web_Homework005" : "",
  images: {
    // The Next.js image optimizer needs a server; Pages has none.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pinimg.com" },
      { protocol: "https", hostname: "imgs.search.brave.com" },
    ],
  },
};

export default nextConfig;
