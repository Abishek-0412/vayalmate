import React from "react";
import Layout from "@/components/layout/Layout";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import PartnerMarquee from "@/components/sections/PartnerMarquee";
import ProductGrid from "@/components/sections/ProductGrid";
import InquiryForm from "@/components/sections/InquiryForm";
import { Toaster } from "@/components/ui/sonner";

const Home = () => {
  return (
    <Layout>
      <Hero />
      <Stats />
      <PartnerMarquee />
      <ProductGrid />
      <InquiryForm />
      <Toaster />
    </Layout>
  );
};

export default Home;
