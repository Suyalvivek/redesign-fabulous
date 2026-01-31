import { motion } from "framer-motion";
import {
  ArrowRight, Facebook, Linkedin, Twitter, Instagram,
  MapPin, Globe
} from "lucide-react";
import { Link } from "react-router-dom";
import { NAV_LINKS } from "../data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background border-t border-border pt-20 pb-8 overflow-hidden font-sans">

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-muted-foreground">

        {/* SECTION 1: Brand + CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 border-b border-border pb-16 mb-16">

          {/* Brand (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link to="/" className="inline-block mb-6">
                {/* Matching Navbar Logo Style - No Invert */}
                <img src="/images/fab-logo.webp" alt="Fabulous Media" className="h-10 w-auto object-contain drop-shadow-sm dark:brightness-110" />
              </Link>

              <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-4 leading-tight">
                Results-driven AI marketing agency.
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-md">
                Helping brands scale revenue through performance marketing, CRO, SEO, and data-led growth strategies.
              </p>

              <div className="flex flex-wrap gap-6 mb-2">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground/90">
                  <span className="text-red-500">⭐</span> 17+ Years Experience
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-foreground/90">
                  <span className="text-purple-500">🚀</span> 1000+ Brands Scaled
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-foreground/90">
                  <span className="text-green-500">📈</span> 3.2x Avg ROI
                </div>
              </div>
            </div>
          </div>

          {/* CTA Block (Right) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 group hover:border-red-500/30 transition-colors duration-500">

              <div className="text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Ready to Accelerate Your Growth?
                </h3>
                <p className="text-muted-foreground">
                  Get a free growth audit from our experts.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <a
                  href="/#contact"
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-red-600 to-purple-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-red-500/20 flex items-center justify-center gap-2"
                >
                  Get Free Growth Audit <ArrowRight size={16} />
                </a>
                <a
                  href="/case-studies"
                  className="px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-muted transition-colors text-center"
                >
                  View Case Studies
                </a>
              </div>
            </div>
          </div>
        </div>


        {/* SECTION 2: Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-16 border-b border-border pb-16">

          {/* Column 1: Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Services</h4>
            <ul className="space-y-3">
              {[
                { name: "Performance Marketing", path: "/services/growth-marketing" },
                { name: "SEO & Organic Growth", path: "/services/growth-marketing" },
                { name: "CRO & Funnels", path: "/services/conversion-cro" },
                { name: "Social Media Marketing", path: "/services/growth-marketing" },
                { name: "Content & Brand Strategy", path: "/services/content-brand" },
                { name: "Web & UX Design", path: "/services/ux-technology" }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-sm text-muted-foreground hover:text-red-500 transition-colors block py-1">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Solutions</h4>
            <ul className="space-y-3">
              {[
                { name: "Lead Generation", path: "/solutions/lead-generation-for-businesses" },
                { name: "E-commerce Growth", path: "/solutions/e-commerce-growth" },
                { name: "B2B Marketing", path: "/solutions/b2b-demand-generation" },
                { name: "Startup Growth", path: "/solutions/startup-growth-go-to-market" },
                { name: "Local Business Growth", path: "/solutions/local-business-growth" }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-sm text-muted-foreground hover:text-red-500 transition-colors block py-1">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: About Us */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">About Us</h4>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/about-us" },
                { name: "Careers", path: "/careers" },
                { name: "Contact", path: "/contact" },
                { name: "Media & Features", path: "/media-features" }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-sm text-muted-foreground hover:text-red-500 transition-colors block py-1">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Resources</h4>
            <ul className="space-y-3">
              {NAV_LINKS.RESOURCES.map(item => (
                <li key={item.title}>
                  <Link to={`/resources/${item.path}`} className="text-sm text-muted-foreground hover:text-red-500 transition-colors block py-1">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>


        {/* SECTION 3: Trust, Locations & Social */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">

          {/* Locations */}
          <div className="flex items-center gap-2 text-muted-foreground text-sm relative group">
            <Globe size={16} className="text-red-500" />

            <span className="cursor-pointer hover:text-foreground transition-colors">
              India
            </span>

            {/* India Cities Tooltip */}
            <div className="absolute bottom-full left-0 mb-3 hidden group-hover:block z-50">
              <div className="bg-popover border border-border rounded-xl px-4 py-3 shadow-xl">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-muted-foreground whitespace-nowrap">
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

            <span className="text-muted-foreground/20">|</span>
            <span>USA</span> <span className="text-muted-foreground/20">|</span>
            <span>UK</span> <span className="text-muted-foreground/20">|</span>
            <span>Canada</span> <span className="text-muted-foreground/20">|</span>
            <span>UAE</span>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-red-500/50 hover:bg-red-500/10 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>


        {/* SECTION 4: Bottom Legal Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {currentYear} Fabulous Media. All rights reserved.
          </p>
          <div className="flex gap-6">
            {[
              { name: 'Privacy Policy', path: '/privacy-policy' },
              { name: 'Terms of Service', path: '/terms-of-service' },
              { name: 'Refund Policy', path: '/refund-policy' }
            ].map(item => (
              <Link key={item.name} to={item.path} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                {item.name}
              </Link>
            ))}
          </div>
        </div>

      </div>

      {/* Large Text Animation - Re-added as requested */}
      <motion.div
        className="w-full overflow-hidden border-t border-border pt-10 opacity-10 select-none pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.1 }}
        transition={{ duration: 1 }}
      >
        <motion.h2
          className="text-[12vw] font-black tracking-tighter text-center leading-none text-foreground whitespace-nowrap"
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