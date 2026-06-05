import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}

export const NavLink = ({ href, children, active, className }: NavLinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        "text-foreground font-sans text-sm md:text-base font-medium tracking-wide transition-all duration-300",
        "hover:text-accent relative",
        "after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300",
        active 
          ? "text-foreground after:w-full" 
          : "after:w-0 hover:after:w-full",
        className
      )}
    >
      {children}
    </a>
  );
};
