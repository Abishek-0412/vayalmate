import React from "react";
import { 
  Carousel as ShadcnCarousel, 
  CarouselContent as ShadcnCarouselContent, 
  CarouselItem as ShadcnCarouselItem, 
  CarouselNext as ShadcnCarouselNext, 
  CarouselPrevious as ShadcnCarouselPrevious 
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import content from "@/../website_content.json";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-slate-950">
      <ShadcnCarousel className="w-full" opts={{ loop: true }}>
        <ShadcnCarouselContent>
          {content.hero.slides.map((slide, index) => (
            <ShadcnCarouselItem key={index}>
              <div className="relative h-[70vh] md:h-[90vh] w-full min-h-[600px]">
                {/* Background Image with Overlay */}
                <motion.div 
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 10, ease: "easeOut" }}
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ 
                    backgroundImage: `linear-gradient(to bottom, rgba(2, 6, 23, 0.7), rgba(2, 6, 23, 0.4)), url('${slide.image}')`,
                    backgroundColor: '#020617'
                  }}
                />
                
                <div className="container relative mx-auto flex h-full flex-col justify-center px-4">
                  <div className="max-w-4xl space-y-8">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/20 backdrop-blur-sm"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider">Trusted by 50,000+ Farmers</span>
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="text-5xl font-black tracking-tight sm:text-7xl md:text-8xl text-white leading-[1.1]"
                    >
                      {slide.title.split(' ').map((word, i) => (
                        <span key={i} className={i === slide.title.split(' ').length - 1 ? "text-primary" : ""}>
                          {word}{' '}
                        </span>
                      ))}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="text-xl text-slate-300 sm:text-2xl max-w-2xl font-light leading-relaxed"
                    >
                      {slide.subtitle}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                      className="flex flex-wrap gap-4 pt-4"
                    >
                      <Button size="lg" className="h-14 px-10 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-bold shadow-xl shadow-accent/20 group">
                        {slide.cta}
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </Button>
                      <Button size="lg" variant="outline" className="h-14 px-10 rounded-full text-white border-white/20 hover:bg-white/10 backdrop-blur-md text-lg group">
                        Learn Our Story
                        <ChevronRight className="ml-1 h-5 w-5 opacity-50 group-hover:opacity-100" />
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </ShadcnCarouselItem>
          ))}
        </ShadcnCarouselContent>
        <div className="absolute bottom-12 right-12 flex gap-4 z-20">
          <ShadcnCarouselPrevious className="static translate-y-0 h-14 w-14 rounded-full border-white/10 bg-white/5 hover:bg-white/20 backdrop-blur-md text-white" />
          <ShadcnCarouselNext className="static translate-y-0 h-14 w-14 rounded-full border-white/10 bg-white/5 hover:bg-white/20 backdrop-blur-md text-white" />
        </div>
      </ShadcnCarousel>
    </section>
  );
};

export default Hero;
