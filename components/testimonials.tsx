import { Marquee } from "@/components/magicui/marquee"

const testimonials = [
  {
    name: "User Flow",
    username: "Input Process",
    body: "The user provides a specific scenario or query (e.g., a JSON object for a loan application, a text description of a medical case).",
  },
  {
    name: "Analysis Engine",
    username: "K2 Think Integration",
    body: "ReasonScope sends the query to K2 Think, which processes the problem and returns its final answer along with its structured, step-by-step reasoning chain.",
  },
  {
    name: "Visualization",
    username: "Interactive Graph",
    body: "The frontend instantly renders this chain as a dynamic, interactive graph. Nodes represent logical steps, and connections represent the flow of reasoning.",
  },
  {
    name: "Tech Stack",
    username: "Modern Architecture",
    body: "Backend: FastAPI server managing requests to a K2 Think Inference endpoint. Frontend: React UI utilizing a powerful graph visualization library.",
  },
  {
    name: "Primary Function",
    username: "Audit & Diagnostics",
    body: "ReasonScope's primary function is to serve as an essential audit and diagnostics tool, making complex AI decisions completely transparent and verifiable.",
  },
  {
    name: "Target Industries",
    username: "High-Stakes Fields",
    body: "Designed specifically for finance, healthcare, and engineering where AI decision transparency is critical for compliance and trust.",
  },
  {
    name: "Value Proposition",
    username: "Trust & Auditability",
    body: "Turning opaque AI systems into auditable, trustworthy assets. The key to unlocking the most valuable applications of AI.",
  },
  {
    name: "Real-time Demo",
    username: "Interactive Experience",
    body: "Our 48-hour MVP will demonstrate the core value through real-time rendering of complete reasoning graphs for financial risk assessment scenarios.",
  },
  {
    name: "Flight Recorder",
    username: "Black Box Solution",
    body: "ReasonScope serves as a 'black box flight recorder' for AI decisions - visualizing the entire reasoning process of the K2 Think model.",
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
            Core Offering
          </h2>

          <p className="mt-5 relative z-10 text-center text-lg text-zinc-500">
            A visual, intuitive debugger that makes AI logic transparent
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
