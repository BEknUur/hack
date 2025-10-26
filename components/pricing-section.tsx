"use client"

import { motion } from "framer-motion"
import { Check, Sparkles } from "lucide-react"

const pricingPlans = [
  {
    name: "Interactive Demo",
    description: "Experience the power of transparent AI reasoning",
    features: ["Real-time reasoning visualization", "Interactive graph exploration", "Financial risk assessment demo", "Step-by-step decision analysis"],
    popular: false,
  },
  {
    name: "Full Platform Access",
    description: "Complete debugging and audit capabilities",
    features: [
      "Unlimited reasoning chain analysis",
      "Complete audit trail export",
      "Custom scenario testing",
      "Advanced visualization tools",
      "Decision tree mapping",
      "Compliance reporting",
    ],
    popular: true,
  },
  {
    name: "Enterprise Integration",
    description: "Deploy and scale with confidence",
    features: [
      "K2 Think API integration",
      "Custom model fine-tuning",
      "Team collaboration features",
      "Advanced security compliance",
      "Dedicated technical support",
      "Custom dataset integration",
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
          >
            <Sparkles className="w-4 h-4 text-[#e78a53]" />
            <span className="text-sm font-medium text-white/80">Demo & Support</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent mb-4">
            Demo & Support
          </h2>

          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-8">
            Our 48-hour MVP will be a functional web dashboard. A user can input a query for a pre-defined use case (e.g., financial risk assessment).
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`relative rounded-2xl p-8 backdrop-blur-sm border transition-all duration-300 ${plan.popular
                ? "bg-gradient-to-b from-[#e78a53]/10 to-transparent border-[#e78a53]/30 shadow-lg shadow-[#e78a53]/10"
                : "bg-white/5 border-white/10 hover:border-white/20"
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-[#e78a53] to-[#e78a53]/80 text-white text-sm font-medium px-4 py-2 rounded-full">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                <p className="text-white/60 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#e78a53] flex-shrink-0" />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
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
          <p className="text-white/60 mb-4">We require a reliable API endpoint for K2-Think-Inference and brief technical mentorship on its best practices.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-[#e78a53] hover:text-[#e78a53]/80 font-medium transition-colors"
          >
            Get in touch with our team →
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
