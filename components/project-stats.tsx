"use client"

import { ArrowUpRight } from "lucide-react"
import { CountUp, Stagger } from "@/components/motion"
import { useLanguage } from "@/contexts/language-context"
import { useProject } from "@/contexts/project-context"
import { links } from "@/lib/links"
import { formatCount } from "@/lib/utils"

// The live numbers under the hero, stacked on a phone and in a row from
// sm, each linking to where it comes from. Each one is left out when its API
// could not be reached, and the grid disappears if none could.
export function ProjectStats() {
  const { t, locale } = useLanguage()
  const { stars, downloads, contributors } = useProject()

  const stats: { label: string; value: number; href: string }[] = []
  if (stars !== null) stats.push({ label: t("hero.stars"), value: stars, href: `${links.github}/stargazers` })
  if (downloads !== null) stats.push({ label: t("stats.downloads"), value: downloads, href: links.releases })
  if (contributors.length > 0) {
    stats.push({ label: t("stats.contributors"), value: contributors.length, href: links.contributors })
  }
  if (stats.length === 0) return null

  return (
    <section aria-label={t("stats.label")} className="pb-16 sm:pb-20 lg:pb-28">
      <div className="container">
        <Stagger as="ul" className="grid border-l border-t border-border sm:grid-cols-3">
          {stats.map(({ label, value, href }, i) => (
            <li key={label} className="border-b border-r border-border">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-3 p-4 transition-colors hover:bg-card sm:gap-4 sm:p-6 lg:p-7"
              >
                <span className="flex items-center justify-between font-mono text-xs tracking-[0.14em] text-brand">
                  {String(i + 1).padStart(2, "0")}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-subtle transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </span>
                <span className="whitespace-nowrap font-display text-[clamp(1.6rem,7.4vw,2.6rem)] leading-none lg:text-[2.75rem]">
                  <CountUp value={value} format={(n) => formatCount(n, locale)} />
                </span>
                <span className="text-sm text-muted-foreground sm:text-[15px]">{label}</span>
              </a>
            </li>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
