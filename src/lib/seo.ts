export const SITE_ORIGIN = "https://method-mind.onrender.com";
export const SITE_NAME = "MethodMind";

export type SeoPage = {
  title: string;
  description: string;
  path: string;
  index: boolean;
};

const pages: Record<string, SeoPage> = {
  "/": {
    path: "/",
    index: true,
    title: "MethodMind — DSA practice, algorithms, and free aptitude",
    description:
      "Practice DSA patterns, algorithms, Python, and JavaScript on MethodMind. The DSA sheet, aptitude, puzzles, streaks, and marks are free. Courses are ₹299 a month.",
  },
  "/about": {
    path: "/about",
    index: true,
    title: "About MethodMind — how the learning site works",
    description:
      "MethodMind teaches one method at a time, then lets students practice it in the browser. The DSA sheet, aptitude, puzzles, streaks, and marks are free.",
  },
  "/contact": {
    path: "/contact",
    index: true,
    title: "Contact MethodMind",
    description:
      "Contact MethodMind for account, payment, refund, and course questions. Email avipawar.dev@gmail.com. Support hours are Monday to Saturday, 10:00 to 18:00 IST.",
  },
  "/pricing": {
    path: "/pricing",
    index: true,
    title: "MethodMind pricing — free practice and ₹299 courses",
    description:
      "The DSA sheet, aptitude, puzzles, streaks, and marks are free on MethodMind. Courses use one monthly subscription of ₹299. Courses are not sold separately.",
  },
  "/terms": {
    path: "/terms",
    index: true,
    title: "MethodMind terms and conditions",
    description:
      "Terms for using MethodMind, including accounts, the free practice services, and the ₹299 monthly course subscription.",
  },
  "/privacy": {
    path: "/privacy",
    index: true,
    title: "MethodMind privacy policy",
    description:
      "How MethodMind stores account details, learning progress, support messages, and subscription records, and how payments are handled by Razorpay.",
  },
  "/refund": {
    path: "/refund",
    index: true,
    title: "MethodMind refund and cancellation policy",
    description:
      "Refund and cancellation rules for the MethodMind ₹299 monthly course subscription. The DSA sheet, aptitude, puzzles, streaks, and marks stay free.",
  },
  "/login": {
    path: "/login",
    index: false,
    title: "Sign in to MethodMind",
    description: "Sign in to MethodMind to keep course progress, streaks, and marks on your account.",
  },
};

const notFound: SeoPage = {
  path: "/",
  index: false,
  title: "Page not found — MethodMind",
  description: "That MethodMind page is not on the path.",
};

const classroom: SeoPage = {
  path: "/learn/courses",
  index: false,
  title: "MethodMind classroom",
  description: "Signed-in practice rooms for courses, algorithms, the DSA sheet, aptitude, and puzzles.",
};

export const publicPaths = ["/", "/about", "/contact", "/pricing", "/terms", "/privacy", "/refund"];

export function normalizePath(pathname: string): string {
  const path = pathname.split("?")[0]?.split("#")[0] || "/";
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path || "/";
}

export function isKnownPath(pathname: string): boolean {
  const path = normalizePath(pathname);
  if (path in pages) return true;
  return path === "/learn" || path.startsWith("/learn/");
}

export function seoFor(pathname: string): SeoPage {
  const path = normalizePath(pathname);
  if (pages[path]) return pages[path];
  if (path === "/learn" || path.startsWith("/learn/")) return { ...classroom, path };
  return { ...notFound, path };
}

export function canonicalUrl(page: SeoPage): string {
  const path = page.index ? page.path : normalizePath(page.path);
  return `${SITE_ORIGIN}${path === "/" ? "/" : path}`;
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function jsonLd(page: SeoPage): string {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      description: pages["/"].description,
      inLanguage: "en",
    },
    {
      "@type": "EducationalOrganization",
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      email: "avipawar.dev@gmail.com",
      founder: { "@type": "Person", name: "Avinash Pawar" },
    },
  ];
  if (page.path === "/" || page.path === "/pricing") {
    graph.push({
      "@type": "Offer",
      name: "MethodMind monthly",
      price: "299",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_ORIGIN}/pricing`,
      description: "Monthly course subscription. The DSA sheet, aptitude, puzzles, streaks, and marks are free.",
    });
  }
  if (page.path === "/") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do I need a CS degree to use it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. MethodMind starts from the method itself — a short lesson, then questions and coding problems that run in your browser. A CS degree helps, but it is not a gate.",
          },
        },
        {
          "@type": "Question",
          name: "How is this different from just grinding LeetCode?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Problems are grouped by pattern, with a lesson and an assignment before the sheet. You learn one approach, then tick problems when the tests pass, instead of hopping between random tags.",
          },
        },
        {
          "@type": "Question",
          name: "Is MethodMind free, and is there mentorship?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The DSA sheet, aptitude, puzzles, streaks, and marks are free. Courses use a monthly subscription at ₹299 per month. Courses are not sold separately.",
          },
        },
      ],
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export function noscriptHtml(page: SeoPage): string {
  const links = publicPaths
    .map((path) => {
      const label = path === "/" ? "Home" : path.slice(1);
      return `<a href="${path}">${label}</a>`;
    })
    .join(" · ");
  return `<noscript><main><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.description)}</p><p>${links}</p></main></noscript>`;
}

function upsert(html: string, pattern: RegExp, tag: string): string {
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

export function applySeoHtml(html: string, pathname: string): string {
  const page = seoFor(pathname);
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = escapeHtml(canonicalUrl(page));
  const robots = page.index ? "index, follow" : "noindex, nofollow";
  let next = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  next = upsert(next, /<meta\s+name="description"[\s\S]*?>/, `<meta name="description" content="${description}" />`);
  next = upsert(next, /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/, `<meta name="robots" content="${robots}" />`);
  next = upsert(next, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  next = upsert(next, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`);
  next = upsert(next, /<meta\s+property="og:description"[\s\S]*?>/, `<meta property="og:description" content="${description}" />`);
  next = upsert(next, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);
  next = upsert(next, /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`);
  next = upsert(next, /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${description}" />`);
  if (page.index) {
    next = next.replace("</head>", `    <script type="application/ld+json">${jsonLd(page)}</script>\n  </head>`);
  }
  next = next.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptHtml(page)}`);
  return next;
}

export function robotsTxt(): string {
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /learn/",
    "Disallow: /login",
    "Disallow: /api/",
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    "",
  ].join("\n");
}

export function sitemapXml(): string {
  const urls = publicPaths
    .map((path) => {
      const loc = `${SITE_ORIGIN}${path === "/" ? "/" : path}`;
      const priority = path === "/" ? "1.0" : path === "/pricing" || path === "/about" ? "0.8" : "0.6";
      return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
