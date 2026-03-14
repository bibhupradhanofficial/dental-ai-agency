/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Testimonials } from "./components/Testimonials";
import { ROIQuestionnaire } from "./components/ROIQuestionnaire";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-orange-500/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <ROIQuestionnaire />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
