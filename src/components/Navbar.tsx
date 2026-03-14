import { motion } from "motion/react";
import { Stethoscope } from "lucide-react";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-zinc-200/50"
    >
      <div className="flex items-center gap-2 text-zinc-950 font-bold text-xl tracking-tight">
        <Stethoscope className="w-6 h-6 text-orange-500" />
        <span>DentalAI</span>
      </div>
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
        <a href="#features" className="hover:text-zinc-950 transition-colors">Platform</a>
        <a href="#testimonials" className="hover:text-zinc-950 transition-colors">Clients</a>
        <a href="#resources" className="hover:text-zinc-950 transition-colors">Resources</a>
      </nav>
      <div className="flex items-center gap-4">
        <button className="hidden md:block text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors">
          Sign In
        </button>
        <button className="px-4 py-2 bg-zinc-950 text-white text-sm font-medium rounded-full hover:bg-zinc-800 transition-colors relative overflow-hidden group">
          <span className="relative z-10">Get Started</span>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
      </div>
    </motion.header>
  );
}
