import React from "react";
import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Wrench, PhoneCall, Settings, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

const Service = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Service request registered! Our technician will call you shortly.");
  };

  return (
    <Layout>
      <section className="bg-slate-900 text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Service & Support
          </motion.h1>
          <p className="text-xl max-w-2xl mx-auto opacity-80">
            Expert care for your agricultural machinery. We ensure minimal downtime for your farm.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Service Form */}
            <div className="lg:col-span-2 bg-slate-50 p-8 md:p-12 rounded-3xl border">
              <h2 className="text-3xl font-bold mb-8">Register Your Complaint</h2>
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Customer Name</label>
                  <input required className="w-full h-12 px-4 rounded-xl border bg-white" placeholder="Enter name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mobile Number</label>
                  <input required className="w-full h-12 px-4 rounded-xl border bg-white" placeholder="+91" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Product Model</label>
                  <input required className="w-full h-12 px-4 rounded-xl border bg-white" placeholder="e.g. 7HP Power Weeder" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Engine Serial Number</label>
                  <input className="w-full h-12 px-4 rounded-xl border bg-white" placeholder="Optional" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-medium">Problem Description</label>
                  <textarea required className="w-full p-4 rounded-xl border bg-white min-h-[150px]" placeholder="Explain the issue you are facing..." />
                </div>
                <Button type="submit" className="md:col-span-2 bg-primary h-14 text-lg font-bold">Submit Service Request</Button>
              </form>
            </div>

            {/* Support Info */}
            <div className="space-y-8">
              <div className="bg-primary text-white p-8 rounded-3xl shadow-xl shadow-primary/20">
                <PhoneCall className="mb-4 h-10 w-10" />
                <h3 className="text-2xl font-bold mb-2">Instant Help?</h3>
                <p className="mb-6 opacity-90">Our technical experts are available for quick troubleshooting via phone.</p>
                <div className="text-xl font-bold">+91 93819 36356</div>
              </div>

              <div className="space-y-6">
                {[
                  { icon: ShieldCheck, title: "Genuine Spare Parts", desc: "We use only original Varsha Agro certified parts." },
                  { icon: Settings, title: "Preventive Maintenance", desc: "Regular checkups to extend your machine life." },
                  { icon: Wrench, title: "On-site Service", desc: "Our technicians visit your farm for major repairs." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors">
                    <item.icon className="shrink-0 text-primary h-6 w-6" />
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Toaster />
    </Layout>
  );
};

export default Service;
