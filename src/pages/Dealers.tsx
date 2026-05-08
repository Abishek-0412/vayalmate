import React from "react";
import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import content from "@/../website_content.json";

const Dealers = () => {
  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Dealer Network
          </motion.h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Join a growing family of {content.dealerNetwork.count} dealers across {content.dealerNetwork.states.length} states in India.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Why Become a <span className="text-primary">Varsha Agro Partner?</span></h2>
              <div className="space-y-6">
                {[
                  { title: "Premium Product Range", desc: "Access to high-quality, in-demand agricultural machinery.", icon: TrendingUp },
                  { title: "Technical Training", desc: "We provide full training for sales and service support.", icon: Users },
                  { title: "Marketing Support", desc: "Benefit from our brand presence and lead generation.", icon: TrendingUp },
                  { title: "Regional Presence", desc: "Strong network in major agricultural hubs.", icon: MapPin },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-muted/30 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-2xl font-bold mb-6">Become a Dealer</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Firm Name</label>
                    <input className="w-full h-10 px-3 rounded-md border bg-white" placeholder="Agro Enterprises" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Person</label>
                    <input className="w-full h-10 px-3 rounded-md border bg-white" placeholder="Name" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">State</label>
                  <select className="w-full h-10 px-3 rounded-md border bg-white">
                    {content.dealerNetwork.states.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <textarea className="w-full p-3 rounded-md border bg-white min-h-[100px]" placeholder="Tell us about your business..." />
                </div>
                <Button className="w-full bg-primary h-12">Submit Application</Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-t">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Regional Presence</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {content.dealerNetwork.states.map((state) => (
              <div key={state} className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-center gap-2 border">
                <MapPin className="text-primary h-5 w-5" />
                <span className="font-medium">{state}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Dealers;
