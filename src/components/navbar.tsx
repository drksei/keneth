import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";

export default function Navbar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30">
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <filter id="liquid-glass" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="2" result="blurred" />
            <feDisplacementMap in="SourceGraphic" in2="blurred" scale="36" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <Dock className="z-50 pointer-events-auto relative h-14 p-2 w-fit mx-auto flex items-center gap-1.5 sm:gap-2 origin-bottom scale-[0.92] min-[420px]:scale-100 border border-white/60 dark:border-white/15 bg-white/25 dark:bg-neutral-950/55 bg-gradient-to-br from-white/60 via-white/15 to-transparent dark:from-white/15 dark:via-black/25 dark:to-black/45 liquid-glass shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(255,255,255,0.35),inset_1px_0_1px_rgba(255,255,255,0.45),inset_-1px_0_1px_rgba(255,255,255,0.45),0_10px_36px_rgba(0,0,0,0.16)]">
        {DATA.navbar.map((item) => {
          const isExternal = item.href.startsWith("http");
          return (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                <a
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  <DockIcon className="rounded-3xl cursor-pointer bg-white/35 dark:bg-black/35 bg-gradient-to-br from-white/50 to-white/10 dark:from-white/15 dark:to-black/20 p-0 text-foreground/80 hover:text-foreground hover:bg-white/55 dark:hover:bg-white/15 backdrop-blur-md border border-white/60 dark:border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors">
                    <item.icon className="size-full rounded-sm overflow-hidden object-contain" />
                  </DockIcon>
                </a>
              </TooltipTrigger>
              <TooltipContent
                side="top"
                sideOffset={8}
                className="liquid-glass rounded-xl border border-white/60 dark:border-white/15 bg-white/35 dark:bg-neutral-950/55 bg-gradient-to-br from-white/60 via-white/15 to-transparent dark:from-white/15 dark:via-black/25 dark:to-black/45 text-foreground px-4 py-2 text-sm font-medium shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(255,255,255,0.35),0_10px_36px_rgba(0,0,0,0.16)]"
              >
                <p>{item.label}</p>
                <TooltipArrow className="fill-white/50 dark:fill-neutral-900/70" />
              </TooltipContent>
            </Tooltip>
          );
        })}
        <Separator
          orientation="vertical"
          className="h-2/3 m-auto w-px bg-foreground/20"
        />
        {Object.entries(DATA.contact.social)
          .filter(([_, social]) => social.navbar)
          .map(([name, social], index) => {
            const isExternal = social.url.startsWith("http");
            const IconComponent = social.icon;
            return (
              <Tooltip key={`social-${name}-${index}`}>
                <TooltipTrigger asChild>
                  <a
                    href={social.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                  >
                    <DockIcon className="rounded-3xl cursor-pointer bg-white/35 dark:bg-black/35 bg-gradient-to-br from-white/50 to-white/10 dark:from-white/15 dark:to-black/20 p-0 text-foreground/80 hover:text-foreground hover:bg-white/55 dark:hover:bg-white/15 backdrop-blur-md border border-white/60 dark:border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors">
                      <IconComponent className="size-full rounded-sm overflow-hidden object-contain" />
                    </DockIcon>
                  </a>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  sideOffset={8}
                  className="liquid-glass rounded-xl border border-white/60 dark:border-white/15 bg-white/35 dark:bg-neutral-950/55 bg-gradient-to-br from-white/60 via-white/15 to-transparent dark:from-white/15 dark:via-black/25 dark:to-black/45 text-foreground px-4 py-2 text-sm font-medium shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(255,255,255,0.35),0_10px_36px_rgba(0,0,0,0.16)]"
                >
                  <p>{name}</p>
                  <TooltipArrow className="fill-white/50 dark:fill-neutral-900/70" />
                </TooltipContent>
              </Tooltip>
            );
          })}
        <Separator
          orientation="vertical"
          className="h-2/3 m-auto w-px bg-foreground/20"
        />
        <Tooltip>
          <TooltipTrigger asChild>
            <DockIcon className="rounded-3xl cursor-pointer bg-white/35 dark:bg-black/35 bg-gradient-to-br from-white/50 to-white/10 dark:from-white/15 dark:to-black/20 p-0 text-foreground/80 hover:text-foreground hover:bg-white/55 dark:hover:bg-white/15 backdrop-blur-md border border-white/60 dark:border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors">
              <ModeToggle className="size-full cursor-pointer" />
            </DockIcon>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            sideOffset={8}
            className="liquid-glass rounded-xl border border-white/60 dark:border-white/15 bg-white/35 dark:bg-neutral-950/55 bg-gradient-to-br from-white/60 via-white/15 to-transparent dark:from-white/15 dark:via-black/25 dark:to-black/45 text-foreground px-4 py-2 text-sm font-medium shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(255,255,255,0.35),0_10px_36px_rgba(0,0,0,0.16)]"
          >
            <p>Theme</p>
            <TooltipArrow className="fill-white/50 dark:fill-neutral-900/70" />
          </TooltipContent>
        </Tooltip>
      </Dock>
    </div>
  );
}
