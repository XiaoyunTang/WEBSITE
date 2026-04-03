const teachingExperience = [
  {
    role: "Teaching Assistant",
    institution: "University College London",
    course: "HIST0212: The Global Economy Since 1700",
  },
  {
    role: "Teaching Assistant",
    institution: "King's College London",
    course: "5SSPP263 The Growth of Financial Capitalism",
  },
]

export function TeachingSection() {
  return (
    <section id="teaching" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
              Teaching
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {teachingExperience.map((item, index) => (
              <div
                key={index}
                className="rounded-lg border border-border bg-card p-6 shadow-sm"
              >
                <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
                  {item.role}
                </p>
                <p className="font-medium text-foreground">{item.institution}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.course}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
