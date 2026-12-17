import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Badge } from "@next-hat/ui/components/ui/badge"
import { ArrowLeft } from "lucide-react"

import { pageMetadata, pageSchema, serializeJsonLd, tagSeo } from "@/lib/seo"
import SearchableList, {
  type StatefileItem,
} from "@/components/searchable-list"

type PageProps = {
  params: Promise<{ tag: string }>
  searchParams: Promise<{ data?: string; version?: string }>
}

function parseTagItems(serialized: string | undefined): StatefileItem[] {
  let items: unknown
  try {
    items = JSON.parse(serialized ?? "")
  } catch {
    notFound()
  }
  if (!Array.isArray(items) || items.length === 0) notFound()
  for (const item of items) {
    if (
      !item ||
      typeof item !== "object" ||
      Array.isArray(item) ||
      typeof item.slug !== "string" ||
      !item.slug ||
      typeof item.name !== "string" ||
      !item.name ||
      typeof item.about !== "string" ||
      typeof item.latestVersion !== "string" ||
      !item.latestVersion ||
      !Array.isArray(item.tags) ||
      !item.tags.every((tag: unknown) => typeof tag === "string")
    ) {
      notFound()
    }
  }
  return items as StatefileItem[]
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { tag } = await params
  const sParams = await searchParams
  const items = parseTagItems(sParams.data)
  const version = sParams.version
  if (typeof version !== "string" || !version) notFound()
  return pageMetadata(tagSeo(tag, version, items))
}

export default async function TagPage({ params, searchParams }: PageProps) {
  const { tag } = await params
  const sParams = await searchParams
  const list = parseTagItems(sParams.data)
  const version = sParams.version
  if (typeof version !== "string" || !version) notFound()
  const page = tagSeo(tag, version, list)
  return (
    <div className="registry-container flex flex-col gap-8 py-8 sm:pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(pageSchema(page)),
        }}
      />
      <header className="flex flex-col items-start gap-4">
        <a
          href={`/${version}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All Statefiles
        </a>
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="min-w-0 max-w-full break-words text-4xl font-semibold tracking-tight sm:text-5xl">
            <span className="text-primary">#</span>
            {tag}
          </h1>
          <Badge variant="outline" className="h-6 font-mono">
            Nanocl {version}
          </Badge>
        </div>
      </header>
      <SearchableList key={tag} items={list} version={version} />
    </div>
  )
}
