"use client"

import { useState } from "react"
import { Button } from "@next-hat/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@next-hat/ui/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@next-hat/ui/components/ui/empty"
import {
  NativeSelect,
  NativeSelectOption,
} from "@next-hat/ui/components/ui/native-select"
import { ArrowRight, Check, ChevronDown, SearchX } from "lucide-react"

import SearchBar from "./search-bar"
import { StatefileLogo } from "./statefile-logo"

export interface StatefileItem {
  slug: string
  name: string
  about: string
  latestVersion: string
  tags: string[]
  logoUrl?: string
}

export default function SearchableList({
  items,
  version,
  versions,
  latestVersion,
}: {
  items: StatefileItem[]
  version: string
  versions?: string[]
  latestVersion?: string
}) {
  const [q, setQ] = useState("")
  const [tag, setTag] = useState("")
  const query = q.trim().toLowerCase()
  const terms = query.split(/\s+/)
  const tags = new Map<string, number>()
  for (const item of items) {
    for (const name of new Set(item.tags)) {
      tags.set(name, (tags.get(name) ?? 0) + 1)
    }
  }

  const filtered = items.filter((item) => {
    if (tag && !item.tags.includes(tag)) return false
    if (!query) return true
    const fields = [
      item.name,
      item.slug,
      item.about,
      ...item.tags.map((t) => `#${t}`),
    ]
    return terms.every((word) =>
      fields.some((field) => field.toLowerCase().includes(word))
    )
  })

  return (
    <section aria-label="Statefile catalog">
      <div className="grid grid-cols-2 items-center gap-3 pb-6 sm:flex">
        <div className="col-span-2 min-w-0 flex-1">
          <SearchBar
            id="global-search-input"
            placeholder="Search names, tags or descriptions"
            onChange={setQ}
            value={q}
          />
        </div>
        <NativeSelect
          aria-label="Filter by tag"
          value={tag}
          onChange={(event) => setTag(event.target.value)}
          className="w-full min-w-0 last:col-span-2 sm:w-40 md:w-48 [&>select]:h-12"
        >
          <NativeSelectOption value="">All tags</NativeSelectOption>
          {Array.from(tags)
            .sort(([a], [b]) => a.localeCompare(b, "en"))
            .map(([name, count]) => (
              <NativeSelectOption key={name} value={name}>
                {name} ({count})
              </NativeSelectOption>
            ))}
        </NativeSelect>
        {versions && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="min-h-12 justify-between gap-2 sm:min-w-40"
              >
                Nanocl {version}
                <ChevronDown aria-hidden="true" data-icon="inline-end" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-44">
              <DropdownMenuGroup>
                {[...versions].reverse().map((release) => (
                  <DropdownMenuItem key={release} asChild className="min-h-10">
                    <a
                      href={`/${release}`}
                      aria-current={release === version ? "page" : undefined}
                    >
                      {release}
                      {release === latestVersion && (
                        <span className="text-xs text-muted-foreground">
                          Latest
                        </span>
                      )}
                      {release === version && (
                        <Check className="ml-auto" aria-hidden="true" />
                      )}
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      <div className="flex items-center justify-between border-y py-3 text-sm text-muted-foreground lg:grid lg:grid-cols-[minmax(0,1fr)_34%_5rem_1.5rem] lg:gap-5">
        <p role="status" aria-atomic="true" className="tabular-nums">
          <span className="font-semibold text-foreground">
            {filtered.length}
          </span>
          {query || tag ? ` of ${items.length}` : ""}{" "}
          {items.length === 1 ? "Statefile" : "Statefiles"}
        </p>
        <span className="hidden lg:block">Tags</span>
        <span className="hidden text-right lg:block">Revision</span>
      </div>
      {filtered.length > 0 ? (
        <ul className="divide-y border-b">
          {filtered.map((item) => (
            <li
              key={item.slug}
              className="group relative grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)_auto_1.25rem] gap-x-3 gap-y-1 py-4 transition-colors hover:bg-muted/50 focus-within:bg-muted/50 lg:grid-cols-[2.5rem_minmax(0,1fr)_34%_5rem_1.5rem] lg:items-center lg:gap-x-5 lg:py-4"
            >
              <div className="row-span-2">
                <StatefileLogo src={item.logoUrl} name={item.name} size="sm" />
              </div>
              <h2 className="min-w-0 text-base leading-6 font-semibold tracking-tight">
                <a
                  href={`/${version}/${item.slug}`}
                  aria-label={`View manual for ${item.name}`}
                  className="break-words after:absolute after:inset-0 hover:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {item.name}
                </a>
              </h2>
              <p className="col-span-3 col-start-2 row-start-2 text-sm leading-5 text-pretty text-muted-foreground lg:col-span-1 lg:col-start-2">
                {item.about}
              </p>
              <div className="col-span-3 col-start-2 flex flex-wrap gap-x-3 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1">
                {item.tags.map((t) => (
                  <a
                    key={t}
                    href={`/tag/${encodeURIComponent(t)}`}
                    className="relative inline-flex min-h-8 items-center rounded-sm font-mono text-xs text-muted-foreground hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    #{t}
                  </a>
                ))}
              </div>
              <span className="col-start-3 row-start-1 font-mono text-xs leading-6 text-muted-foreground lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:text-right lg:text-sm">
                <span className="sr-only">Revision </span>
                {item.latestVersion}
              </span>
              <ArrowRight
                className="col-start-4 row-start-1 mt-1 size-4 justify-self-end text-muted-foreground group-hover:text-primary group-focus-within:text-primary lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:mt-0"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      ) : (
        <Empty className="py-14">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>
              <h2>
                {query || tag
                  ? "No matching Statefiles"
                  : "No Statefiles available"}
              </h2>
            </EmptyTitle>
            <EmptyDescription>
              {query || tag
                ? "Try a different name or clear the tag filter."
                : "There are no Statefiles in this collection yet."}
            </EmptyDescription>
          </EmptyHeader>
          {(query || tag) && (
            <EmptyContent>
              <Button
                variant="outline"
                className="min-h-11"
                onClick={() => {
                  setQ("")
                  setTag("")
                  document.getElementById("global-search-input")?.focus()
                }}
              >
                {tag ? "Clear filters" : "Clear search"}
              </Button>
            </EmptyContent>
          )}
        </Empty>
      )}
    </section>
  )
}
