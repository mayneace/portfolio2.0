import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button-variants";
import { socialLinks } from "./social-links";

interface SocialLinksProps {
  className?: string;
  linkClassName?: string;
  textClassName?: string;
  iconClassName?: string;
  showIcons?: boolean;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
}

export default function SocialLinks({
  className,
  linkClassName,
  textClassName,
  iconClassName,
  showIcons = true,
  variant = "ghost",
  size = "lg",
}: SocialLinksProps) {
  return (
    <ul
      aria-label="Social links"
      className={cn("flex flex-col gap-3", className)}
    >
      {socialLinks.map(
        ({ name, href, icon: Icon, iconClassName: socialIconClassName }) => {
          const isMail = href.startsWith("mailto:");

          return (
            <li key={name}>
              <a
                href={href}
                target={isMail ? undefined : "_blank"}
                rel={isMail ? undefined : "noreferrer"}
                className={buttonVariants({
                  variant,
                  size,
                  className: cn("justify-end gap-3 text-base", linkClassName),
                })}
              >
                <span className={textClassName}>{name}</span>
                {showIcons && (
                  <Icon
                    className={cn("size-6", socialIconClassName, iconClassName)}
                    aria-hidden="true"
                  />
                )}
              </a>
            </li>
          );
        },
      )}
    </ul>
  );
}
