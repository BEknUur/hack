import { motion } from "framer-motion"
import Image from "next/image"

const teamMembers = [
    {
        name: "Turarbek",
        role: "SWE Engineer",
        image: "/turarbek.jpg",
        description: "Software Engineering Expert"
    },
    {
        name: "Sultan",
        role: "ML & AI Engineer",
        image: "/sultan.jpg",
        description: "Machine Learning Specialist"
    },
    {
        name: "Beknur",
        role: "Founding Engineer & Frontend Developer",
        image: "/beknur.jpg",
        description: "Full-Stack Development Lead"
    },
    {
        name: "Nurdaulet",
        role: "Product Engineer & Project Manager",
        image: "/nurda.jpg",
        description: "Product & Project Management"
    }
]

export function TeamSection() {
    return (
        <section id="team" className="relative py-24 px-4 bg-black">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
                        <span className="text-sm font-medium text-white/80">Our Team</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent mb-4">
                        Meet the Team
                    </h2>

                    <p className="text-lg text-white/60 max-w-2xl mx-auto mb-8">
                        The brilliant minds behind ReasonScope, working together to make AI reasoning transparent and auditable.
                    </p>
                </motion.div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group relative"
                        >
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-sm">
                                {/* Profile Image */}
                                <div className="relative aspect-square overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="text-center">
                                        <h3 className="text-xl font-bold text-white mb-2">
                                            {member.name}
                                        </h3>
                                        <p className="text-[#e78a53] font-medium mb-2">
                                            {member.role}
                                        </p>
                                        <p className="text-white/70 text-sm">
                                            {member.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Hover Glow Effect */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#e78a53]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-center mt-16"
                >
                    <p className="text-white/60 mb-4">
                        Ready to work with our team?
                    </p>
                    <motion.a
                        href="https://docs.google.com/document/d/1XWGMjpdadvhex9gb8mTva7VI-qZouBO2fTsFZZDBsYk/edit?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#e78a53] to-[#e78a53]/80 text-white font-medium rounded-full hover:shadow-lg hover:shadow-[#e78a53]/25 transition-all duration-200"
                    >
                        Get in Touch
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M7 17L17 7" />
                            <path d="M7 7h10v10" />
                        </svg>
                    </motion.a>
                </motion.div>
            </div>
        </section>
    )
}
