import React from "react";
import Layout from "@/components/layout/Layout";
import InquiryForm from "@/components/sections/InquiryForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import content from "@/../website_content.json";

const Contact = () => {
  return (
    <Layout>
      <section className="bg-slate-900 text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-80">
            We are here to help you. Reach out to us via phone, email, or visit our office.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="p-8 bg-muted/30 rounded-2xl space-y-4 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto">
                <Phone size={24} />
              </div>
              <h3 className="font-bold">Call Us</h3>
              <p className="text-sm text-muted-foreground">{content.company.headOffice.phone}</p>
              <p className="text-sm text-muted-foreground">{content.company.headOffice.mobile}</p>
            </div>
            
            <div className="p-8 bg-muted/30 rounded-2xl space-y-4 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto">
                <Mail size={24} />
              </div>
              <h3 className="font-bold">Email Us</h3>
              <p className="text-sm text-muted-foreground">{content.company.headOffice.email}</p>
            </div>

            <div className="p-8 bg-muted/30 rounded-2xl space-y-4 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold">Visit Us</h3>
              <p className="text-sm text-muted-foreground">{content.company.headOffice.address}</p>
            </div>

            <div className="p-8 bg-muted/30 rounded-2xl space-y-4 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto">
                <Clock size={24} />
              </div>
              <h3 className="font-bold">Working Hours</h3>
              <p className="text-sm text-muted-foreground">{content.company.headOffice.hours}</p>
            </div>
          </div>
        </div>
      </section>

      <InquiryForm />

      {/* Map Placeholder */}
      <section className="h-[400px] bg-slate-200 w-full relative">
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <p className="text-xl font-medium italic">[ Interactive Google Map Placeholder ]</p>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
