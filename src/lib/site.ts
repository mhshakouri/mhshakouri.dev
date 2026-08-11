export const site = {
  name: "Hossein Shakouri",
  /* Compact brand for narrow viewports; matches the domain and his handles. */
  handle: "mhshakouri",
  fullName: "Mohammad Hossein Shakouri",
  /* Both titles, in the resume's own order and spelling ("Frontend", not
     "Front-End"). The dual title is deliberate: it matches the resume and
     LinkedIn word for word, so a recruiter comparing the three sees one
     person. Change all three together or none. */
  role: "Frontend Team Lead",
  roleDetail: "Senior Frontend Engineer",
  url: "https://mhshakouri.dev",
  description:
    "Personal website of Hossein Shakouri, frontend team lead and senior frontend engineer in Istanbul, with 15+ years shipping Vue, Nuxt, React, and Next.js at scale. Writing on architecture, performance, and AI-first delivery.",
  github: "https://github.com/mhshakouri",
  /* This site's own source, linked from the footer next to "Built AI-first". */
  repo: "https://github.com/mhshakouri/mhshakouri.dev",
  linkedin: "https://www.linkedin.com/in/mhshakouri",
  email: "mhshakouri@gmail.com",
  location: "Istanbul, Türkiye",
  /* /uses returns once it has real content (see docs/PLAN.md) */
  nav: [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/blog", label: "Blog" },
    { href: "/resume", label: "Resume" },
    { href: "/contact", label: "Contact" },
  ],
} as const;
