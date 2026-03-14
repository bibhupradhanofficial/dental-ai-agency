import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Sarah Jenkins",
    role: "Smile Dental Studio",
    rating: 4.9,
    text: "The AI reactivation campaign brought in $42,000 in previously lost revenue within the first 30 days. It's completely transformed how we handle follow-ups.",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    name: "Dr. Michael Chen",
    role: "Advanced Dentistry",
    rating: 5.0,
    text: "Our front desk is no longer overwhelmed with basic questions. The AI assistant handles 80% of inquiries and books appointments directly into Dentrix.",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    name: "Dr. Emily Rodriguez",
    role: "Family Dental Care",
    rating: 4.8,
    text: "We've seen a 35% increase in new patient bookings since implementing the system. The 24/7 response time makes a huge difference.",
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    name: "Dr. James Wilson",
    role: "Premier Orthodontics",
    rating: 4.9,
    text: "The ROI is incredible. The system pays for itself in the first week of every month just from the automated recall campaigns.",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    name: "Dr. Lisa Thompson",
    role: "Cosmetic Smiles",
    rating: 5.0,
    text: "Patients love the instant responses. We've had several reviews specifically mentioning how easy it was to book an appointment.",
    color: "text-rose-500",
    bg: "bg-rose-50",
  },
  {
    name: "Dr. David Kim",
    role: "Modern Dental Group",
    rating: 4.9,
    text: "Implementation was seamless. The team was incredibly helpful, and the AI learned our specific practice protocols very quickly.",
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-zinc-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-zinc-950 mb-4"
          >
            Our trusted <span className="text-white bg-orange-500 px-3 py-1 rounded-lg inline-block transform -rotate-2">Clients</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-zinc-600 max-w-2xl mx-auto"
          >
            Our mission is to drive growth and enhance the lives of dental professionals by delivering superior AI systems that exceed expectations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-zinc-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`px-3 py-1 rounded-full text-sm font-bold ${testimonial.bg} ${testimonial.color}`}>
                    {testimonial.role}
                  </div>
                  <div className="flex items-center gap-1 text-zinc-950 font-bold">
                    {testimonial.rating}
                    <Star className={`w-4 h-4 fill-current ${testimonial.color}`} />
                  </div>
                </div>
                <p className="text-zinc-600 leading-relaxed mb-8">
                  "{testimonial.text}"
                </p>
              </div>
              <div>
                <h4 className="font-bold text-zinc-950">{testimonial.name}</h4>
                <p className="text-sm text-zinc-500">Verified Client</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
