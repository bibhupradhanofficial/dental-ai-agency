import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { CalendarCheck, Users, TrendingUp, Zap, Shield, BarChart } from "lucide-react";
import { MouseEvent } from "react";

const features = [
  {
    icon: CalendarCheck,
    title: "Automated Booking",
    description: "Our AI assistant handles patient inquiries 24/7, booking appointments directly into your practice management software.",
  },
  {
    icon: Users,
    title: "Patient Reactivation",
    description: "Intelligently identify and reach out to dormant patients with personalized SMS campaigns that convert.",
  },
  {
    icon: TrendingUp,
    title: "Revenue Growth",
    description: "Increase case acceptance rates with automated follow-ups and educational content tailored to each patient's needs.",
  },
  {
    icon: Zap,
    title: "Instant Responses",
    description: "Never miss a lead. AI responds to website chats, texts, and social media messages in under 60 seconds.",
  },
  {
    icon: Shield,
    title: "HIPAA Compliant",
    description: "Enterprise-grade security ensures all patient data and communications meet strict healthcare regulations.",
  },
  {
    icon: BarChart,
    title: "Advanced Analytics",
    description: "Track ROI, appointment volume, and campaign performance in real-time with our intuitive dashboard.",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0], index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      className="group relative p-8 border-r border-b border-zinc-200 border-dashed hover:bg-zinc-50 transition-colors overflow-hidden"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(249, 115, 22, 0.08),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center mb-6 transition-transform duration-300">
          <motion.div
            whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <feature.icon className="w-6 h-6 text-orange-600" />
          </motion.div>
        </div>
        <h3 className="text-xl font-bold text-zinc-950 mb-3">{feature.title}</h3>
        <p className="text-zinc-600 leading-relaxed">{feature.description}</p>
      </div>
    </motion.div>
  );
}

export function Features() {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 md:mb-24 text-center md:text-left">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black tracking-tight text-zinc-950 mb-6"
          >
            Automation is <br />
            <span className="text-zinc-400">everything</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-zinc-600 max-w-2xl"
          >
            The fastest patient response times, cross-channel high availability, and seamless practice workflows. Powered by the DentalAI Stack.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200 border-dashed">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
