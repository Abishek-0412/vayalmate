import React from "react";
import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import content from "@/../website_content.json";

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Our Story
          </motion.h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Dedicated to empowering farmers with high-quality, innovative agricultural machinery since 2014.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be the most trusted partner for Indian farmers by providing cutting-edge agricultural solutions 
                 that are affordable, durable, and efficient. We believe in sustainable farming powered by technology.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t">
                {content.company.stats.map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground uppercase">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1000&auto=format&fit=crop" 
                alt="Agricultural Field" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">Why Choose Varsha Agro?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Quality Assurance", 
                desc: "Every machine undergoes rigorous testing to ensure it meets our high standards." 
              },
              { 
                title: "Expert Support", 
                desc: "Our technical team is always ready to assist you with maintenance and operation." 
              },
              { 
                title: "Farmer First", 
                desc: "We design our products based on direct feedback from farmers across India." 
              }
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold mb-4 text-primary">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
