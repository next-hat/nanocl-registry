import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Button } from "@next-hat/ui/components/ui/button"
import { ArrowUpRight, BookOpen, GitPullRequest } from "lucide-react"

import {
  getSeoRegistry,
  pageMetadata,
  pageSchema,
  serializeJsonLd,
  versionSeo,
} from "@/lib/seo"
import { StatefileStack } from "@/components/statefile-stack"

import SearchableList, {
  type StatefileItem,
} from "../../components/searchable-list"

type PageProps = {
  params: Promise<{ version: string }>
  searchParams: Promise<{ data?: string; home?: string }>
}

function parseVersionData(serialized: string | undefined): {
  statefiles: Record<string, StatefileItem>
} {
  let data: unknown
  try {
    data = JSON.parse(serialized ?? "")
  } catch {
    notFound()
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) notFound()
  const statefiles = (data as Record<string, unknown>).statefiles
  if (
    !statefiles ||
    typeof statefiles !== "object" ||
    Array.isArray(statefiles)
  ) {
    notFound()
  }
  for (const item of Object.values(statefiles)) {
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
  return data as { statefiles: Record<string, StatefileItem> }
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { version } = await params
  const sParams = await searchParams
  const data = parseVersionData(sParams.data)
  return pageMetadata(versionSeo(version, data, sParams.home === "1"))
}

export default async function VersionPage({ params, searchParams }: PageProps) {
  const { version } = await params
  const sParams = await searchParams
  const data = parseVersionData(sParams.data)
  const page = versionSeo(version, data, sParams.home === "1")
  const { versions, latestVersion } = getSeoRegistry()
  const list = Object.values(data.statefiles)
  return (
    <div className="registry-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(pageSchema(page)),
        }}
      />
      <header className="grid items-center gap-8 py-7 md:grid-cols-[1.2fr_1fr] lg:py-12">
        <div className="flex flex-col items-start gap-3 sm:gap-4">
          <p className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
            Statefile catalog
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Nanocl Registry
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground lg:text-lg">
            Browse YAML templates for Nanocl. Check the arguments and preview
            each Statefile before you deploy.
          </p>
          <a
            href="https://docs.next-hat.com/guides/nanocl/get-started/statefile"
            className="inline-flex min-h-10 items-center gap-2 rounded-sm text-sm font-medium hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
          >
            <BookOpen className="size-4" aria-hidden="true" />
            Get started with Statefiles
            <ArrowUpRight className="size-4 text-primary" aria-hidden="true" />
          </a>
        </div>
        <StatefileStack version={version} />
      </header>
      <SearchableList
        key={version}
        items={list}
        version={version}
        versions={versions}
        latestVersion={latestVersion}
      />
      <section className="flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-14">
        <div className="flex max-w-xl flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight">
            Contribute a Statefile
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Add your YAML and metadata to the matching Nanocl version in the
            registry repository, then open a pull request for review.
          </p>
        </div>
        <Button
          asChild
          variant="outline"
          className="min-h-11 self-start sm:self-auto"
        >
          <a href="https://github.com/next-hat/nanocl-registry/tree/master/statefiles">
            <GitPullRequest aria-hidden="true" data-icon="inline-start" />
            Browse the repository
            <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
          </a>
        </Button>
      </section>
    </div>
  )
}
