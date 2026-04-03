import { Mail, MapPin } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
              Contact
            </h2>
          </div>
          <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                    Institution
                  </p>
                  <p className="font-medium text-foreground">King&apos;s College London</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:xiaoyun.tang@kcl.ac.uk"
                    className="font-medium text-primary hover:underline transition-colors"
                  >
                    xiaoyun.tang@kcl.ac.uk
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
