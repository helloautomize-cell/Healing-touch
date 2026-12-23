import { KJS_DESIGNATION } from "@/lib/site-config";
import type { SpotKey } from "@/components/illustrations";

export type ServiceItem = { href: string; title: string; sub: string; icon: SpotKey };

export const GUT_UNIT: ServiceItem[] = [
  { href: "/services/gallbladder-stones/", title: "Gallbladder and bile duct", sub: "Gallstones, jaundice, ERCP", icon: "gall" },
  { href: "/services/hernia-repair/", title: "Hernia repair", sub: "Groin, navel and scar hernias", icon: "hernia" },
  { href: "/services/piles-fissure-fistula/", title: "Piles, fissure and fistula", sub: "Bleeding, pain, swelling", icon: "piles" },
  { href: "/services/endoscopy-colonoscopy-ercp/", title: "Endoscopy and ERCP", sub: "Camera tests, day procedures", icon: "scope" },
  { href: "/services/appendix-surgery/", title: "Appendix", sub: "Pain on the right side", icon: "appendix" },
  { href: "/services/gi-cancer-surgery/", title: "GI cancer surgery", sub: "And repeat surgery", icon: "complex" },
  { href: "/services/thyroid-breast-surgery/", title: "Thyroid and breast", sub: "Lumps and surgery", icon: "thyroid" },
];

export const WOMENS_UNIT: ServiceItem[] = [
  { href: "/services/pregnancy-care/", title: "Pregnancy and delivery", sub: "Normal, painless, caesarean", icon: "preg" },
  { href: "/services/high-risk-pregnancy/", title: "High-risk pregnancy", sub: "Closer care, more checks", icon: "baby" },
  { href: "/services/fibroids-cysts-gynae-surgery/", title: "Fibroids and cysts", sub: "And gynae surgery", icon: "gyn" },
  { href: "/services/help-to-conceive/", title: "Help to conceive", sub: "Fertility checks, IUI", icon: "fert" },
];

export const DOCTORS = [
  {
    href: "/doctors/dr-kanwal-jeet-singh/",
    name: "Dr. Kanwaljeet Singh",
    unit: "Gut unit",
    role: KJS_DESIGNATION, // menu card: his title line only (full designation is on the profile)
    color: "#0A7CC2",
    avatar: "/images/doctors/dr-kanwal-jeet-singh-avatar.jpg",
    links: [
      { href: "/services/gallbladder-stones/", label: "Gallbladder" },
      { href: "/services/hernia-repair/", label: "Hernia" },
      { href: "/services/endoscopy-colonoscopy-ercp/", label: "Endoscopy" },
      { href: "/services/appendix-surgery/", label: "Appendix" },
    ],
  },
  {
    href: "/doctors/dr-nivedita-singh/",
    name: "Dr. Nivedita Singh",
    unit: "Women's unit",
    role: "Obstetrician and gynaecologist",
    color: "#8E2077",
    avatar: "/images/doctors/dr-nivedita-singh-avatar.jpg",
    links: [
      { href: "/services/pregnancy-care/", label: "Pregnancy" },
      { href: "/services/high-risk-pregnancy/", label: "High risk" },
      { href: "/services/fibroids-cysts-gynae-surgery/", label: "Gynae surgery" },
      { href: "/services/help-to-conceive/", label: "Fertility" },
    ],
  },
] as const;

export const MAIN_LINKS = [
  { href: "/hospital/", label: "The hospital" },
  { href: "/guides/", label: "Patient guides" },
  { href: "/contact/", label: "Contact" },
] as const;
