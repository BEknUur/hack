import { Marquee } from "@/components/magicui/marquee"

const testimonials = [
  {
    name: "Zero Errors",
    username: "Core Feature",
    body: "AI that doesn't make mistakes. No more debugging AI-generated bugs. Clean code architecture understanding built-in.",
  },
  {
    name: "Tech Stack",
    username: "Infrastructure",
    body: "LiteStar + PostgreSQL (pgvector) + Redis + RabbitMQ + DuckDB + ExpoRouter + shadcn/ui + Docker + Caddy + K2 Think",
  },
  {
    name: "Context Aware",
    username: "Intelligence",
    body: "Never forgets context. Maintains consistency throughout your project. Remembers every architectural decision.",
  },
  {
    name: "Clean Code",
    username: "Quality Standard",
    body: "Production-ready code from the first generation. Follows best practices and architectural patterns automatically.",
  },
  {
    name: "48-Hour MVP",
    username: "Speed",
    body: "Build complete MVPs in 48 hours with zero errors. Cross-platform support. Save time from traditional programming and debugging.",
  },
  {
    name: "K2 Think Model",
    username: "Latest AI",
    body: "One of the latest platforms. Better tuning with better datasets. Prioritizes current best practices over old data.",
  },
  {
    name: "We Need",
    username: "Join Us",
    body: "Looking for datasets and mentors who can help with K2 Think integration. Help us build the future of AI coding.",
  },
  {
    name: "Cross-Platform",
    username: "Universal",
    body: "Works everywhere. Desktop, mobile, web. One solution for all your development needs. Replace ChatGPT for coding.",
  },
  {
    name: "Must Have Tool",
    username: "Essential",
    body: "Not just an idea, it's a necessity. Top solution without mistakes, errors, or problems. The future of development is here.",
  },
]

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

const TestimonialCard = ({
  name,
  username,
  body,
}: {
  img?: string
  name: string
  username: string
  body: string
}) => {
  return (
    <div className="relative w-full max-w-xs overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-10 shadow-[0px_2px_0px_0px_rgba(255,255,255,0.1)_inset]">
      <div className="absolute -top-5 -left-5 -z-10 h-40 w-40 rounded-full bg-gradient-to-b from-[#e78a53]/10 to-transparent blur-md"></div>

      <div className="text-white/90 leading-relaxed mb-6">{body}</div>

      <div className="flex flex-col gap-1">
        <div className="leading-5 font-medium tracking-tight text-white">{name}</div>
        <div className="leading-5 tracking-tight text-white/60">{username}</div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="mb-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-[540px]">
          <div className="flex justify-center">
            <button
              type="button"
              className="group relative z-[60] mx-auto rounded-full border border-white/20 bg-white/5 px-6 py-1 text-xs backdrop-blur transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-100 md:text-sm"
            >
              <div className="absolute inset-x-0 -top-px mx-auto h-0.5 w-1/2 bg-gradient-to-r from-transparent via-[#e78a53] to-transparent shadow-2xl transition-all duration-500 group-hover:w-3/4"></div>
              <div className="absolute inset-x-0 -bottom-px mx-auto h-0.5 w-1/2 bg-gradient-to-r from-transparent via-[#e78a53] to-transparent shadow-2xl transition-all duration-500 group-hover:h-px"></div>
              <span className="relative text-white">Project Info</span>
            </button>
          </div>
          <h2 className="from-foreground/60 via-foreground to-foreground/60 dark:from-muted-foreground/55 dark:via-foreground dark:to-muted-foreground/55 mt-5 bg-gradient-to-r bg-clip-text text-center text-4xl font-semibold tracking-tighter text-transparent md:text-[54px] md:leading-[60px] __className_bb4e88 relative z-10">
            What We Offer
          </h2>

          <p className="mt-5 relative z-10 text-center text-lg text-zinc-500">
            AI-powered development that eliminates errors and accelerates your workflow
          </p>
        </div>

        <div className="my-16 flex max-h-[738px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
          <div>
            <Marquee pauseOnHover vertical className="[--duration:20s]">
              {firstColumn.map((testimonial) => (
                <TestimonialCard key={testimonial.username} {...testimonial} />
              ))}
            </Marquee>
          </div>

          <div className="hidden md:block">
            <Marquee reverse pauseOnHover vertical className="[--duration:25s]">
              {secondColumn.map((testimonial) => (
                <TestimonialCard key={testimonial.username} {...testimonial} />
              ))}
            </Marquee>
          </div>

          <div className="hidden lg:block">
            <Marquee pauseOnHover vertical className="[--duration:30s]">
              {thirdColumn.map((testimonial) => (
                <TestimonialCard key={testimonial.username} {...testimonial} />
              ))}
            </Marquee>
          </div>
        </div>

       
      </div>
    </section>
  )
}
