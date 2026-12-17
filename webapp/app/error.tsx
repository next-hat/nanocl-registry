"use client"

import { Button } from "@next-hat/ui/components/ui/button"

export default function RegistryError() {
  return (
    <div
      role="alert"
      className="registry-container flex flex-col items-start gap-5 py-16 sm:py-24"
    >
      <p className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
        Nanocl Registry
      </p>
      <h1 className="text-4xl font-semibold tracking-tight">
        Unable to load this page
      </h1>
      <p className="max-w-lg leading-7 text-muted-foreground">
        Try again or return to the catalog to find a different Statefile.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button className="min-h-11" onClick={() => window.location.reload()}>
          Try again
        </Button>
        <Button variant="outline" asChild className="min-h-11">
          <a href="/">Browse Statefiles</a>
        </Button>
      </div>
    </div>
  )
}
