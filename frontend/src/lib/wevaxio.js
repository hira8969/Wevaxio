// Central brand data + WhatsApp helpers
export const BRAND = {
  name: "Wevaxio",
  tagline: "Build. Brand. Grow.",
  phone: "+91 7065757279",
  phoneDigits: "7065757279",
  phoneTel: "+917065757279",
  whatsappNumber: "917065757279",
  email: "hello@wevaxio.com",
  address:
    "Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar, Odisha 751001",
  city: "Bhubaneswar",
  state: "Odisha",
  country: "India",
  postalCode: "751001",
  established: 2019,
};

export const whatsappUrl = (message) => {
  const text =
    message ||
    "Hello Wevaxio, I would like to discuss a project.";
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
};

export const telUrl = `tel:${BRAND.phoneTel}`;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
