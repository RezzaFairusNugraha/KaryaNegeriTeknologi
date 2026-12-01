export const company = {
  name: "Karya Negeri Teknologi",
  shortName: "Karya Negeri",
  legalStatus: "Badan usaha sedang dalam proses pendirian.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "halo@karyanegeri.id",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://karyanegeri.id",
} as const;
