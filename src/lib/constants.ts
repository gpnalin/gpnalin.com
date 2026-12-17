export const CURRENT_ROLE = "Senior Backend Developer";

export const SITE_CONFIG = {
  name: "Nalin Perera",
  title: `Nalin Perera | ${CURRENT_ROLE} in Dubai`,
  description:
    "I’m Nalin Perera, a senior backend developer at Ounass in Dubai. I work on Adobe Commerce (Magento 2), Node.js services and Cloudflare Workers.",
  url: "https://gpnalin.com",
  ogImage: "/images/og-default.png",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Writing", href: "/blog" },
] as const;

export const SOCIAL_LINKS = {
  email: "gpnalin@gmail.com",
  linkedin: "https://www.linkedin.com/in/gpnalin",
  github: "https://github.com/gpnalin",
} as const;
