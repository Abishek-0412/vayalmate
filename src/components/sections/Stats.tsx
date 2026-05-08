import React from "react";
import { motion } from "framer-motion";
import content from "@/../website_content.json";

const Stats = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.company.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-12 rounded-[2rem] bg-muted border border-border text-center hover:bg-white hover:border-primary/20 hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="text-6xl font-black text-primary mb-4 group-hover:scale-110 transition-transform duration-500">
                {stat.value}
              </div>
              <div className="text-muted-foreground font-black uppercase tracking-[0.2em] text-[10px]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
