import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const footerLinks = {
  companyInfo: {
    title: "FABULOUS MEDIA",
    subtitle: "THE AI MARKETING AGENCY",
    locations: "DELHI | JAIPUR | MUMBAI | US | UK | CANADA | UAE",
    description:
      "360° Marketing Agency with overall 50+ Digital Marketing Experts & 200+ GO Professionals globally. Pro-results with an ethical approach, assuring high service levels.",
  },
  terms: [
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Refund Policy", href: "#" },
  ],
  services: [
    { name: "Brand Strategy", href: "#" },
    { name: "Digital Marketing", href: "#" },
    { name: "Web Development", href: "#" },
    { name: "Creative Design", href: "#" },
    { name: "SEO & PPC", href: "#" },
    { name: "Content Marketing", href: "#" },
  ],
  social: ["IG", "LI", "TW", "FB"],
};

export function Footer() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <footer 
      ref={containerRef} 
      className="relative pt-20 pb-10 overflow-hidden bg-white dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-white/5 transition-colors duration-300"
    >
      {/* Subtle background glow for Dark Mode */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-600/10 blur-[120px] pointer-events-none hidden dark:block" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Left Column: Brand & Socials */}
          <div className="md:col-span-4 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-black tracking-tighter text-red-600">
                {footerLinks.companyInfo.title}
              </h2>
              <p className="text-[10px] font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase">
                {footerLinks.companyInfo.subtitle}
              </p>
            </div>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm">
              {footerLinks.companyInfo.description}
            </p>

            <div className="flex gap-3">
              {footerLinks.social.map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-400 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Middle Columns: Links */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-red-600 mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((service) => (
                <li key={service.name}>
                  <a href={service.href} className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-red-600 mb-6">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">Our Work</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Right Column: Newsletter */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-red-600 mb-6">Stay Updated</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Subscribe to our newsletter for insights and updates.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="w-full bg-gray-100 dark:bg-white/5 border border-transparent focus:border-red-600 dark:focus:border-red-600 outline-none rounded-full py-3 px-6 text-sm transition-all"
              />
              <button className="absolute right-1 top-1 bottom-1 px-4 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Big Animated Logo Text */}
        <motion.div
          className="pt-10 border-t border-gray-100 dark:border-white/5"
          style={{ y: textY, opacity: textOpacity }}
        >
          <h2 className="text-[12vw] font-black tracking-[calc(-0.05em)] text-center leading-none select-none opacity-10 dark:opacity-20 text-gray-900 dark:text-white">
            FABULOUS MEDIA
          </h2>
          <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">
              © {new Date().getFullYear()} Fabulous Media. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.terms.map(link => (
                <a key={link.name} href={link.href} className="text-[10px] text-gray-400 uppercase tracking-widest hover:text-red-600 transition-colors">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}