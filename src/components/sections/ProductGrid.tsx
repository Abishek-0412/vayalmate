import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import content from "@/../website_content.json";

const ProductGrid = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Premium Machinery for <span className="text-primary">Modern Farmers</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore our range of high-performance agricultural tools designed to maximize productivity and minimize effort.
            </p>
          </div>
          <Link to="/products">
            <Button variant="ghost" className="text-primary font-semibold group">
              View All Products 
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {content.products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <Card className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 group bg-white rounded-3xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <span className="text-white text-sm font-medium">Click to view details</span>
                  </div>
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-primary/90 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{product.category}</Badge>
                  </div>
                </div>
                <CardHeader className="space-y-3 p-8">
                  <CardTitle className="text-2xl font-black group-hover:text-primary transition-colors">{product.name}</CardTitle>
                  <CardDescription className="line-clamp-2 text-base leading-relaxed">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-8 pb-4">
                  <div className="flex flex-wrap gap-2">
                    {product.models.map((model) => (
                      <Badge key={model} variant="secondary" className="font-semibold bg-slate-100 text-slate-600 border-none rounded-lg px-3">
                        {model}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="p-8 pt-4">
                  <Link 
                    to={`/products/${product.id}`}
                    className="inline-flex items-center justify-center rounded-2xl bg-accent text-accent-foreground h-14 px-8 w-full text-base font-bold transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/30 group/btn"
                  >
                    Explore Specifications
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
