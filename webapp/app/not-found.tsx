import { Button } from "@next-hat/ui/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="registry-container flex flex-col items-start gap-5 py-16 sm:py-24">
      <p className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
        404 / Nanocl Registry
      </p>
      <h1 className="text-4xl font-semibold tracking-tight">
        Registry page not found
      </h1>
      <p className="max-w-lg leading-7 text-muted-foreground">
        Check the Nanocl version, Statefile name or revision in the link. You
        can also search the latest catalog.
      </p>
      <Button asChild className="min-h-11">
        <a href="/">
          <ArrowLeft data-icon="inline-start" aria-hidden="true" />
          Browse Statefiles
        </a>
      </Button>
    </div>
  )
}
