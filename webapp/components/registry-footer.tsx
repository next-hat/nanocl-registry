import Image from "next/image"
import { Separator } from "@next-hat/ui/components/ui/separator"

const groups = [
  {
    title: "Build",
    links: [
      ["Next Hat Console", "https://next-hat.com/console"],
      ["Open source", "https://next-hat.com/oss"],
      ["Documentation", "https://docs.next-hat.com"],
      ["Learn", "https://learn.next-hat.com"],
    ],
  },
  {
    title: "Connect",
    links: [
      ["Contact", "https://next-hat.com/contact"],
      ["Sponsorship", "https://next-hat.com/sponsorship"],
      ["GitHub", "https://github.com/next-hat"],
      ["Discord", "https://discord.gg/WV4Aac8uZg"],
    ],
  },
  {
    title: "Resources",
    links: [
      [
        "Statefile reference",
        "https://docs.next-hat.com/references/nanocl/statefile",
      ],
      ["Blog", "https://docs.next-hat.com/blog"],
      ["Service status", "https://status.next-hat.com"],
      ["Privacy policy", "https://next-hat.com/legal/privacy-policy"],
      ["Terms of service", "https://next-hat.com/legal/tos"],
    ],
  },
]

export function RegistryFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 py-10 lg:grid-cols-[1.1fr_2fr] lg:py-14">
          <div className="flex flex-col items-start gap-4">
            <a
              href="https://next-hat.com"
              className="flex items-center gap-3 text-xl font-semibold tracking-tight"
            >
              <Image
                src="/logo3.png"
                alt=""
                width={36}
                height={36}
                className="rounded-full"
              />
              Next Hat
            </a>
            <a
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Nanocl Statefile Registry
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map(({ title, links }) => (
              <nav
                key={title}
                aria-label={title}
                className="flex flex-col items-start gap-3"
              >
                <h2 className="mb-2 text-sm font-semibold">{title}</h2>
                {links.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="py-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
        </div>
        <Separator />
        <div className="flex flex-col gap-3 py-7 text-xs leading-6 text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Next Hat. All rights reserved.</p>
          <a
            href="https://github.com/next-hat/nanocl-registry"
            className="hover:text-foreground"
          >
            Registry source on GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
