const methods = [
  "Historical archives",
  "NLP",
  "OCR",
  "Econometric analysis",
]

export function ResearchSection() {
  return (
    <section id="research" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
              Current Research
            </h2>
          </div>
          <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-3">
              PhD Thesis
            </p>
            <h3 className="text-xl md:text-2xl font-medium text-foreground leading-snug text-balance">
              &ldquo;Banking Crises in East Asia: A Textual and Econometric Exploration Analysis, 1881-1936.&rdquo;
            </h3>
            <div className="mt-6 flex flex-wrap gap-2">
              {methods.map((method) => (
                <span
                  key={method}
                  className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
