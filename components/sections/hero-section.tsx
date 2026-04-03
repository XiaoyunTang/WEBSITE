export function HeroSection() {
  return (
    <section className="relative py-24 md:py-32 lg:py-40">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground text-balance">
            Xiaoyun Tang
          </h1>
          <p className="mt-4 text-lg md:text-xl text-primary font-medium">
            ESRC-funded PhD Candidate in Political Economy, King&apos;s College London
          </p>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-muted-foreground max-w-2xl text-pretty">
            Economic historian working across archives, text, and data to study banking crises, financial narratives, and information flows in East Asia.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/XiaoYun_Tang_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-8 py-3.5 text-base font-medium text-primary-foreground shadow-md hover:bg-primary/90 hover:shadow-lg transition-all active:scale-[0.98]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" x2="12" y1="15" y2="3" />
              </svg>
              Download CV
            </a>
            <a
              href="#research"
              className="inline-flex items-center justify-center rounded-md border border-border bg-background px-6 py-3.5 text-base font-medium text-foreground shadow-sm hover:bg-secondary transition-colors"
            >
              View Research
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md border border-border bg-background px-6 py-3.5 text-base font-medium text-foreground shadow-sm hover:bg-secondary transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
      {/* Subtle decorative element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary/50 to-transparent pointer-events-none hidden lg:block" />
    </section>
  )
}
