export const siteConfig = {
  name: "Bait Clean",
  serviceArea: "Sharjah · Ajman",
  phoneNumber: "+971547590840",
  phoneDisplayNumber: "+971 54 759 0840",
  whatsappNumber: "971547590840",
  operatingHours: "Monday–Saturday, 8:00 AM – 4:00 PM",
  email: "baitclean.uae@gmail.com",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}`;
