import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

interface LetsworktogetherProps {
  className?: string;
  icon?: LucideIcon;
  variant?: ComponentProps<typeof Button>["variant"];
}

export default function Letsworktogether({
  className,
  icon: Icon = ArrowRight,
  variant = "default",
}: LetsworktogetherProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap py-2 items-center justify-center gap-4",
        className,
      )}
    >
      <Button
        render={<a href="#contact" />}
        nativeButton={false}
        variant={variant}
        size="lg"
        className="rounded-full px-5 py-6 font-bold"
      >
        Let's Work Together <Icon aria-hidden="true" />
      </Button>
    </div>
  );
}
