const supervisors = [
  { name: "Dr. David Chilosi" },
  { name: "Dr. Gabriel Geisler Mesevage" },
  { name: "Dr. Nora Yitong Qiu" },
]

export function SupervisorsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
              Supervisors
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {supervisors.map((supervisor) => (
              <div
                key={supervisor.name}
                className="rounded-lg border border-border bg-card p-5 shadow-sm"
              >
                <p className="font-medium text-foreground">{supervisor.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
