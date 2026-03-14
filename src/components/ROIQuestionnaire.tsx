import { useState } from "react";
import { motion } from "motion/react";
import { Calculator, ArrowRight, DollarSign, Users, Mail, User, Phone } from "lucide-react";

export function ROIQuestionnaire() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lostRevenue, setLostRevenue] = useState(0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const leads = Number(formData.get("subscribers")) || 0;
    const value = Number(formData.get("value")) || 0;
    const emails = Number(formData.get("emails")) || 0;
    
    // Simple mock calculation: 
    // Assume 2% of subscribers would convert per month if emailed optimally (e.g., 4 times a month).
    // If they send fewer emails, they lose that potential.
    const potentialConversions = leads * 0.02;
    const missedOpportunity = potentialConversions * value;
    
    // Adjust based on how many they currently send (0 sends = 100% loss of this potential)
    // Cap the loss factor between 0 and 1
    const lossFactor = Math.max(0, Math.min(1, 1 - (emails / 4))); 
    
    setLostRevenue(missedOpportunity * lossFactor);
    setIsSubmitted(true);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden border-t border-zinc-200">
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6"
          >
            <Calculator className="w-8 h-8 text-orange-600" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black tracking-tight text-zinc-950 mb-4"
          >
            How much is your practice <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">losing?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-600 max-w-2xl mx-auto"
          >
            Find out exactly how much money your dental practice is losing every month by not having automated email systems installed.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-zinc-200 rounded-3xl p-8 md:p-12 shadow-xl shadow-zinc-200/50"
        >
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-950 flex items-center gap-2">
                    <User className="w-4 h-4 text-zinc-400" /> Name
                  </label>
                  <input required type="text" name="name" className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" placeholder="Dr. Jane Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-950 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-zinc-400" /> Email
                  </label>
                  <input required type="email" name="email" className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" placeholder="jane@dentalpractice.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-950 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-zinc-400" /> Phone Number <span className="text-zinc-400 font-normal">(Optional)</span>
                  </label>
                  <input type="tel" name="phone" className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" placeholder="(555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-950 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-zinc-400" /> Average Value Per Lead ($)
                  </label>
                  <input required type="number" name="value" min="0" className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" placeholder="e.g. 1500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-950 flex items-center gap-2">
                    <Users className="w-4 h-4 text-zinc-400" /> Email Subscribers
                  </label>
                  <input required type="number" name="subscribers" min="0" className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" placeholder="e.g. 2500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-950 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-zinc-400" /> Emails Sent Per Week
                  </label>
                  <input required type="number" name="emails" min="0" className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" placeholder="e.g. 0" />
                </div>
              </div>
              
              <button type="submit" className="w-full group relative px-8 py-4 bg-zinc-950 text-white font-bold text-lg rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 mt-4">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Calculate Lost Revenue <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-50 mb-6">
                <DollarSign className="w-10 h-10 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-zinc-950 mb-2">Estimated Monthly Loss</h3>
              <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 mb-6">
                ${lostRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
              <p className="text-zinc-600 max-w-md mx-auto mb-8">
                That's how much revenue is slipping through the cracks every single month. Our AI email systems can help you capture this lost value.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="px-6 py-3 bg-zinc-100 text-zinc-950 font-bold rounded-xl hover:bg-zinc-200 transition-colors"
              >
                Recalculate
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
