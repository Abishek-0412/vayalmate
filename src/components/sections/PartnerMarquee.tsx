import React from "react";
import { motion } from "framer-motion";

const partners = [
  "John Deere", "Mahindra", "Kubota", "Sonalika", "Massey Ferguson", 
  "New Holland", "Eicher", "Escorts", "TAFE", "Force Motors"
];

const PartnerMarquee = () => {
  return (
    <div className="bg-muted py-12 border-y border-border overflow-hidden whitespace-nowrap">
      <div className="container mx-auto px-4 mb-6 text-center">
        <span className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Our Strategic Partners & Suppliers</span>
      </div>
      <div className="flex relative">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center min-w-full"
        >
          {[...partners, ...partners].map((partner, i) => (
            <div key={i} className="text-3xl md:text-5xl font-black text-border hover:text-primary transition-colors cursor-default">
              {partner}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default PartnerMarquee;
