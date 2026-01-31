import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { RevealText } from "./RevealText";
import { MagneticButton } from "./MagneticButton";

export function ContactSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formState.name.trim()) newErrors.name = "Name is required";
    if (!formState.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formState.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  // Improved class handling for light/dark mode inputs
  const inputClasses = (field) =>
    `w-full px-4 py-4 border rounded-xl focus:outline-none transition-all duration-300
     bg-white dark:bg-secondary 
     text-foreground dark:text-white
     placeholder-muted-foreground
     ${errors[field]
      ? "border-red-500 ring-2 ring-red-500/10 focus:border-red-500"
      : focusedField === field
        ? "border-primary ring-2 ring-primary/10 shadow-lg"
        : "border-border dark:border-white/10 hover:border-primary/50"
    }`;

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-32 relative overflow-hidden bg-background transition-colors duration-300"
    >
      {/* Subtle background glow - consistent brand red but lower opacity in light mode */}
      <motion.div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.15) 0%, transparent 70%)'
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">

          {/* Left Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="text-sm font-bold tracking-[0.3em] uppercase mb-4 text-red-600"
            >
              Get In Touch
            </motion.p>

            <RevealText className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-foreground leading-tight">
              Let's create <br />something great
            </RevealText>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg mb-12 max-w-md leading-relaxed"
            >
              Ready to transform your brand? We'd love to hear about your project. Let's start a conversation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              {[
                { label: "Email", value: "hello@fabulousmedia.in", href: "mailto:hello@fabulousmedia.in" },
                { label: "Phone", value: "+91 76544 84444", href: "tel:+917654484444" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  className="group p-6 -ml-6 rounded-2xl transition-all duration-300 hover:bg-muted dark:hover:bg-white/5"
                  whileHover={{ x: 10 }}
                >
                  <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">{item.label}</p>
                  <a
                    href={item.href}
                    className="text-xl font-medium text-foreground hover:text-red-600 dark:hover:text-red-500 transition-colors flex items-center gap-3"
                  >
                    {item.value}
                    <svg className="w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </motion.div>
              ))}

              <div className="p-6 -ml-6">
                <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-4">Locations</p>
                <div className="flex flex-wrap gap-2">
                  {["India", "US", "UK", "Canada", "UAE"].map((location, i) => (
                    <motion.span
                      key={location}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="px-4 py-1.5 text-xs font-semibold border border-border rounded-full text-muted-foreground hover:border-red-600 hover:text-red-600 transition-colors cursor-default"
                    >
                      {location}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="bg-card/50 p-8 md:p-10 rounded-3xl border border-border"
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center mb-6 shadow-xl shadow-red-600/20">
                    <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">Message Sent!</h3>
                  <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-sm font-bold text-red-600 hover:text-red-700 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Name</label>
                      <input
                        type="text"
                        value={formState.name}
                        onChange={(e) => {
                          setFormState({ ...formState, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: null });
                        }}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        className={inputClasses("name")}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider ml-1">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email</label>
                      <input
                        type="email"
                        value={formState.email}
                        onChange={(e) => {
                          setFormState({ ...formState, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: null });
                        }}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        className={inputClasses("email")}
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider ml-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Company</label>
                    <input
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      onFocus={() => setFocusedField("company")}
                      onBlur={() => setFocusedField(null)}
                      className={inputClasses("company")}
                      placeholder="Your Company"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Message</label>
                    <textarea
                      value={formState.message}
                      onChange={(e) => {
                        setFormState({ ...formState, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: null });
                      }}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      rows={4}
                      className={`${inputClasses("message")} resize-none`}
                      placeholder="Tell us about your project..."
                    />
                    {errors.message && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider ml-1">{errors.message}</p>}
                  </div>

                  <MagneticButton className="w-full pt-4">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-red-600 hover:bg-red-700 text-white px-8 py-5 rounded-xl font-bold shadow-lg shadow-red-600/20 flex items-center justify-center gap-3 transition-colors disabled:opacity-70"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.span
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          Processing...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </>
                      )}
                    </motion.button>
                  </MagneticButton>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}