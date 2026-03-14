import { Stethoscope } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 py-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
          <Stethoscope className="w-6 h-6 text-orange-500" />
          <span>DentalAI</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-zinc-500">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
        <p className="text-sm text-zinc-600">
          © {new Date().getFullYear()} DentalAI Agency. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
