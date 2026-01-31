import { motion } from "framer-motion";

export function GrowthMaestro() {
  return (
    <section className="relative py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left – Founder + Poster Images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative space-y-6"
          >


            {/* Poster Image */}
            <img
              src="/images/mag.webp"
              alt="Growth Maestro Poster"
              className="w-full max-w-xl rounded-3xl shadow-xl border border-border dark:border-white/10"
            />
          </motion.div>

          {/* Right – Founder Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-xl group"
          >
            <h3 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-6 transition-colors duration-300 group-hover:text-red-600">
              Growth Maestro
            </h3>

            {/* RED vertical line */}
            <div className="border-l-4 border-gray-300 dark:border-slate-600 pl-6 space-y-6 text-muted-foreground transition-colors duration-300 group-hover:border-red-600">
              <p className="text-lg leading-relaxed">
                Seasoned Startup Mentor / Investor, Business Growth Maestro, and
                Digital Evangelist since 2005.
              </p>

              <p className="text-lg leading-relaxed">
                Helping startups, e-commerce, and internet ventures harness
                business growth platforms, marketing, digital, and tech to
                ensure sustainable and rapid growth.
              </p>

              <div className="inline-block bg-foreground text-background px-5 py-2 font-semibold tracking-wide">
                Love to meet founders, entrepreneurs & innovators.
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}