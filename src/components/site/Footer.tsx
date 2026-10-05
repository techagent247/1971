import { SiteFooter } from "@/components/premium/SiteFooter";
import logo1971 from "@/assets/the1971-logo.png";
import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Music2 } from "lucide-react";
import { businessInfo, openingHours, siteConfig } from "@/lib/restaurant";
import { Logo, navLinks } from "./Header";

const icons: Record<string, typeof Facebook> = { facebook: Facebook, instagram: Instagram, youtube: Youtube, tiktok: Music2 };

export function Footer() {
  return (
    <SiteFooter accent="#d4af37" logo={<img src={logo1971} alt="Thè 1971" className="h-24 w-24 object-contain" />} name="Thè 1971" tagline="Bangladeshi cuisine in Harpenden, celebrating the heritage and legacy of 1971." address={["36 Station Rd", "Harpenden AL5 4ST"]} hours={["Mon–Thu 5:30pm – 11pm", "Fri–Sat 5:30pm – 11:30pm", "Sun 5:30pm – 10:30pm"]} phones={["01582 766954"]} email={"info@the1971.co.uk"} links={[{ label: "Menu", href: "/menu" }, { label: "About", href: "/about" }, { label: "Gallery", href: "/gallery" }, { label: "Book a table", href: "/book" }, { label: "Allergy info", href: "/allergy-information" }, { label: "Contact", href: "/contact" }]} socials={undefined} orderUrl={"https://the1971.co.uk/"} />
  );
}
