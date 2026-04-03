export function PublicationSection() {
  return (
    <section id="publication" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
              Publication
            </h2>
          </div>
          <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">
                <svg
                  className="h-5 w-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-foreground leading-relaxed">
                  <span className="font-medium">Qiu, Nora Yitong, and Tang, Xiaoyun.</span>{" "}
                  &ldquo;Disciplining the State: Confiscation and Strategic Governance in Late Imperial Qing China.&rdquo;
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                      Conditionally Accepted
                    </span>
                    <span className="italic">Past &amp; Present</span> (Oxford University Press)
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
