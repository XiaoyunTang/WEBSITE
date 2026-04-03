export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
              About
            </h2>
          </div>
          <p className="text-lg md:text-xl leading-relaxed text-foreground">
            My research combines historical archives with natural language processing and econometric analysis to examine how information moved, how anxiety spread, and how financial instability was understood in East Asia between 1881 and 1936. Before joining King&apos;s, I completed an MSc in Economic History (Research) at LSE, where I graduated with Distinction, received the Hunt Prize for Best Dissertation, and was awarded a Highly Commended Overall Masters Performance.
          </p>
        </div>
      </div>
    </section>
  )
}
