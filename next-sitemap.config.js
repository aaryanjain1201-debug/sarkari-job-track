/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://sarkarigovtjob.online",
  generateRobotsTxt: true,
  changefreq: "daily",
  priority: 0.7,
  exclude: ["/admin", "/admin/*", "/api/*"],
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "Bingbot", allow: "/" },
      { userAgent: "Applebot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
    ],
    additionalSitemaps: [
      "https://sarkarigovtjob.online/sitemap.xml",
    ],
  },
};
