import { motion } from "framer-motion";
import {
  ArrowRight, Facebook, Linkedin, Twitter, Instagram,
  MapPin, Globe
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B0B0F] border-t border-white/5 pt-20 pb-8 overflow-hidden font-sans">

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-gray-300">

        {/* SECTION 1: Brand + CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 border-b border-white/5 pb-16 mb-16">

          {/* Brand (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <a href="/" className="inline-block mb-6">
                {/* Matching Navbar Logo Style - No Invert */}
                <img src="/images/fab-logo.webp" alt="Fabulous Media" className="h-10 w-auto object-contain drop-shadow-sm brightness-110" />
              </a>

              <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 leading-tight">
                Results-driven AI marketing agency.
              </h3>
              <p className="text-base text-gray-400 leading-relaxed mb-8 max-w-md">
                Helping brands scale revenue through performance marketing, CRO, SEO, and data-led growth strategies.
              </p>

              <div className="flex flex-wrap gap-6 mb-2">
                <div className="flex items-center gap-2 text-sm font-medium text-white/90">
                  <span className="text-red-500">⭐</span> 17+ Years Experience
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-white/90">
                  <span className="text-purple-500">🚀</span> 1000+ Brands Scaled
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-white/90">
                  <span className="text-green-500">📈</span> 3.2x Avg ROI
                </div>
              </div>
            </div>
          </div>

          {/* CTA Block (Right) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 group hover:border-red-500/30 transition-colors duration-500">

              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

              <div className="text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Ready to Accelerate Your Growth?
                </h3>
                <p className="text-gray-400">
                  Get a free growth audit from our experts.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-red-600 to-purple-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-red-500/20 flex items-center justify-center gap-2">
                  Get Free Growth Audit <ArrowRight size={16} />
                </button>
                <button className="px-6 py-3 rounded-lg border border-white/20 text-white font-medium hover:bg-white/5 transition-colors text-center">
                  View Case Studies
                </button>
              </div>
            </div>
          </div>
        </div>


        {/* SECTION 2: Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-16 border-b border-white/5 pb-16">

          {/* Column 1: Services */}
          <div>
            <h4 className="font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {[
                "Performance Marketing", "SEO & Organic Growth", "CRO & Funnels",
                "Social Media Marketing", "Content & Brand Strategy", "Web & UX Design"
              ].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-red-400 transition-colors block py-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h4 className="font-semibold text-white mb-6">Solutions</h4>
            <ul className="space-y-3">
              {[
                "Lead Generation", "E-commerce Growth", "B2B Marketing",
                "Startup Growth", "Local Business Growth"
              ].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-red-400 transition-colors block py-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              {[
                "About Us", "Case Studies", "Industries", "Careers", "Contact"
              ].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-red-400 transition-colors block py-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h4 className="font-semibold text-white mb-6">Resources</h4>
            <ul className="space-y-3">
              {[
                "Blog", "Growth Playbooks", "Free Tools", "FAQs"
              ].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-red-400 transition-colors block py-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>


        {/* SECTION 3: Trust, Locations & Social */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">

          {/* Locations */}
          <div className="flex items-center gap-2 text-gray-400 text-sm relative group">
            <Globe size={16} className="text-red-500" />

            <span className="cursor-pointer hover:text-white transition-colors">
              India
            </span>

            {/* India Cities Tooltip */}
            <div className="absolute bottom-full left-0 mb-3 hidden group-hover:block">
              <div className="bg-[#0B0B0F] border border-white/10 rounded-xl px-4 py-3 shadow-xl">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-gray-300 whitespace-nowrap">
                  <li>Delhi</li>
                  <li>Gurgaon</li>
                  <li>Noida</li>
                  <li>Faridabad</li>
                  <li>Jaipur</li>
                  <li>Pune</li>
                  <li>Mumbai</li>
                  <li>Hyderabad</li>
                  <li>Bangalore</li>
                </ul>
              </div>
            </div>

            <span className="text-white/20">|</span>
            <span>USA</span> <span className="text-white/20">|</span>
            <span>UK</span> <span className="text-white/20">|</span>
            <span>Canada</span> <span className="text-white/20">|</span>
            <span>UAE</span>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-red-500/50 hover:bg-red-500/10 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>


        {/* SECTION 4: Bottom Legal Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {currentYear} Fabulous Media. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms', 'Refund Policy'].map(item => (
              <a key={item} href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Large Text Animation - Re-added as requested */}
      <motion.div
        className="w-full overflow-hidden border-t border-white/5 pt-10 opacity-10 select-none pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.1 }}
        transition={{ duration: 1 }}
      >
        <motion.h2
          className="text-[12vw] font-black tracking-tighter text-center leading-none text-white whitespace-nowrap"
          initial={{ x: "-20%" }}
          whileInView={{ x: "0%" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          FABULOUS MEDIA
        </motion.h2>
      </motion.div>
    </footer>
  );
}