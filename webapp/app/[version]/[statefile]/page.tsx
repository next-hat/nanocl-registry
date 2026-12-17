import { isValidElement, type ReactNode } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Button } from "@next-hat/ui/components/ui/button"
import { Table } from "@next-hat/ui/components/ui/table"
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Download,
  Link2,
  Terminal,
} from "lucide-react"
import Markdown from "react-markdown"
import SyntaxHighlighter from "react-syntax-highlighter"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypeRaw from "rehype-raw"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"

import {
  absoluteUrl,
  pageMetadata,
  pageSchema,
  serializeJsonLd,
  statefileSeo,
  type StatefileEntry,
} from "@/lib/seo"
import { ShareStatefile } from "@/components/share-statefile"
import { StatefileCodeBlock } from "@/components/statefile-code-block"
import { StatefileLogo } from "@/components/statefile-logo"

import { statefileToMarkdown } from "../../../lib/statefileToMarkdown"

type PageProps = {
  params: Promise<{ version: string; statefile: string }>
  searchParams: Promise<{ entry?: string }>
}

type ManualEntry = StatefileEntry & {
  about: string
  tags: string[]
  yamlText: string
}

function parseEntry(serialized: string | undefined): ManualEntry {
  let entry: unknown
  try {
    entry = JSON.parse(serialized ?? "")
  } catch {
    notFound()
  }
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) notFound()
  const item = entry as Record<string, unknown>
  if (
    typeof item.name !== "string" ||
    !item.name ||
    typeof item.about !== "string" ||
    !Array.isArray(item.tags) ||
    !item.tags.every((tag: unknown) => typeof tag === "string") ||
    typeof item.yamlText !== "string" ||
    !item.yamlText ||
    (item.slug !== undefined && typeof item.slug !== "string") ||
    (item.longAbout !== undefined && typeof item.longAbout !== "string") ||
    (item.logoUrl !== undefined && typeof item.logoUrl !== "string") ||
    (item.version !== undefined && typeof item.version !== "string") ||
    (item.latestVersion !== undefined &&
      typeof item.latestVersion !== "string") ||
    !(
      (typeof item.version === "string" && item.version) ||
      (typeof item.latestVersion === "string" && item.latestVersion)
    )
  ) {
    notFound()
  }
  return entry as ManualEntry
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { version, statefile } = await params
  const sParams = await searchParams
  const entry = parseEntry(sParams.entry)
  return pageMetadata(statefileSeo(version, statefile, entry))
}

export default async function StatefilePage({
  params,
  searchParams,
}: PageProps) {
  const { version, statefile } = await params
  const sParams = await searchParams
  const entry = parseEntry(sParams.entry)
  const page = statefileSeo(version, statefile, entry)
  const statefileVersion = entry.version || entry.latestVersion || notFound()
  const revisionHref = entry.version
    ? page.path.slice(0, page.path.lastIndexOf("/"))
    : `${page.path}/${encodeURIComponent(statefileVersion)}`
  const markdown = statefileToMarkdown(
    entry,
    absoluteUrl(page.path).replace(/^https:\/\//, "")
  )
  const sections = [
    "Description",
    "Render locally",
    "Arguments",
    "Synopsis",
    "Content",
  ].filter((title) => markdown.includes(`\n## ${title}\n`))
  const manualLinks = (
    <>
      <nav aria-label="In this manual" className="flex flex-col">
        <h2 className="mb-2 hidden text-sm font-semibold lg:block">
          In this manual
        </h2>
        {sections.map((title) => (
          <a
            key={title}
            href={`#${title.toLowerCase().replaceAll(" ", "-")}`}
            className="inline-flex min-h-10 items-center rounded-sm text-sm text-muted-foreground hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            {title === "Content" ? "YAML content" : title}
          </a>
        ))}
      </nav>
      <div className="mt-4 flex flex-wrap gap-x-4 border-t py-2 text-sm lg:flex-col lg:pt-4">
        <a
          className="inline-flex min-h-10 items-center gap-2 rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
          href={revisionHref}
        >
          <Link2 className="size-4" aria-hidden="true" />
          {entry.version
            ? "Latest revision"
            : `Pin revision ${statefileVersion}`}
        </a>
        <a
          className="inline-flex min-h-10 items-center gap-2 rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
          href="https://docs.next-hat.com/references/nanocl/statefile"
        >
          <BookOpen className="size-4" aria-hidden="true" />
          Statefile reference
          <ArrowUpRight className="size-4 text-primary" aria-hidden="true" />
        </a>
      </div>
    </>
  )
  return (
    <div className="flex min-w-0 w-full flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(pageSchema(page)),
        }}
      />
      <header className="border-b">
        <div className="registry-container flex flex-col gap-5 py-5 sm:gap-6 sm:py-8">
          <div className="flex items-center justify-between gap-4">
            <a
              href={`/${version}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All Statefiles
            </a>
            <div className="w-28">
              <ShareStatefile
                url={absoluteUrl(page.path)}
                title={page.title}
                text={page.description}
              />
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <StatefileLogo src={entry.logoUrl} name={entry.name} />
            <div className="flex min-w-0 flex-col gap-2">
              <p className="font-mono text-xs font-semibold tracking-wide text-primary">
                Nanocl {version} ·{" "}
                {entry.version ? "Pinned revision" : "Statefile"}{" "}
                {statefileVersion}
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-balance wrap-anywhere sm:text-5xl">
                {entry.name}
              </h1>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-1">
              {entry.about && (
                <p className="max-w-2xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
                  {entry.about}
                </p>
              )}
              {entry.tags.length > 0 && (
                <div className="flex flex-wrap gap-x-4">
                  {entry.tags.map((tag) => (
                    <a
                      key={tag}
                      href={`/tag/${encodeURIComponent(tag)}`}
                      className="inline-flex min-h-8 items-center rounded-sm font-mono text-sm text-muted-foreground hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      #{tag}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <Button asChild className="min-h-11 max-sm:flex-1">
                <a href="#render-locally">
                  <Terminal data-icon="inline-start" aria-hidden="true" />
                  Render locally
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="min-h-11 max-sm:flex-1"
              >
                <a
                  download={`${statefile}-${statefileVersion}.yml`}
                  href={`data:text/yaml;charset=utf-8,${encodeURIComponent(entry.yamlText)}`}
                >
                  <Download data-icon="inline-start" aria-hidden="true" />
                  Download YAML
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>
      <div className="registry-container grid min-w-0 items-start gap-6 pt-3 pb-8 lg:py-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
        <aside
          aria-label="Statefile details"
          className="min-w-0 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:border-l lg:pl-6"
        >
          <details className="border-b pb-3 lg:hidden">
            <summary className="flex min-h-11 cursor-pointer items-center justify-between rounded-sm text-sm font-medium hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">
              In this manual
              <ChevronDown
                aria-hidden="true"
                className="size-4 in-open:rotate-180"
              />
            </summary>
            {manualLinks}
          </details>
          <div className="hidden lg:block">{manualLinks}</div>
        </aside>
        <article
          aria-label={`${entry.name} manual`}
          className="registry-prose min-w-0 lg:col-start-1 lg:row-start-1"
        >
          <Markdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[
              rehypeSlug,
              [rehypeAutolinkHeadings, { behavior: "wrap" }],
              rehypeRaw,
            ]}
            components={{
              table({ node: _node, ref: _ref, ...props }) {
                return (
                  <Table
                    tabIndex={0}
                    aria-label="Statefile reference table"
                    {...props}
                  />
                )
              },
              th({ node: _node, ...props }) {
                return <th scope="col" {...props} />
              },
              pre({ children }) {
                if (
                  !isValidElement<{ children?: ReactNode; className?: string }>(
                    children
                  )
                ) {
                  return <pre>{children}</pre>
                }
                const code = String(children.props.children ?? "").replace(
                  /\n$/,
                  ""
                )
                const language = /language-([\w-]+)/.exec(
                  children.props.className || ""
                )?.[1]
                return (
                  <StatefileCodeBlock
                    key={code}
                    code={code}
                    language={language}
                  >
                    <SyntaxHighlighter
                      language={language || "text"}
                      useInlineStyles={false}
                      wrapLongLines={language === "sh"}
                      PreTag="pre"
                      tabIndex={0}
                    >
                      {code}
                    </SyntaxHighlighter>
                  </StatefileCodeBlock>
                )
              },
            }}
          >
            {markdown.replace(/^# Statefile Manual\n\n/, "")}
          </Markdown>
        </article>
      </div>
    </div>
  )
}
