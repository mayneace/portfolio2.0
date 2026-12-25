import { GitBranch, Mail, Phone, type LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";

export interface SocialLink {
  name: string;
  href: string;
  icon: LucideIcon;
  iconClassName: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: "Mail",
    href: profile.mail,
    icon: Mail,
    iconClassName: "text-destructive",
  },
  {
    name: "Github",
    href: profile.github,
    icon: GitBranch,
    iconClassName: "text-primary",
  },
  {
    name: "Whatsapp",
    href: profile.whatsapp,
    icon: Phone,
    iconClassName: "text-emerald-500",
  },
];
