export const siteConfig = {
  name: "SitusCom",
  tagline: "Developer Agency",
  description:
    "Membangun solusi digital otomatis berbasis AI, dari arsitektur sistem enterprise hingga source code siap pakai. SitusCom — Developer Agency & Digital Store.",
  url: "https://situscom.com",
  ogImage: "/images/og-image.png",
  links: {
    github: "https://github.com/situscom",
    whatsapp: "https://wa.me/6281234567890",
  },
  creator: "SitusCom Developer Agency",
  keywords: [
    "developer agency",
    "source code",
    "web development",
    "AI integration",
    "HRIS",
    "face recognition",
    "custom software",
    "digital store",
    "SaaS",
    "automation",
  ],
} as const;

export const navConfig = {
  mainNav: [
    { title: "Home", href: "/" },
    { title: "Services", href: "/services" },
    { title: "Portfolio", href: "/portfolio" },
    { title: "Store", href: "/store" },
    { title: "Contact", href: "/contact" },
  ],
  dashboardNav: [
    { title: "Overview", href: "/dashboard", icon: "LayoutDashboard" },
    { title: "Downloads", href: "/dashboard/downloads", icon: "Download" },
    { title: "Purchases", href: "/dashboard/purchases", icon: "Receipt" },
    { title: "Settings", href: "/dashboard/settings", icon: "Settings" },
  ],
} as const;
