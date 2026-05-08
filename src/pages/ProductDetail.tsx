import React from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import content from "@/../website_content.json";

const ProductDetail = () => {
  const { id } = useParams();
  const product = content.products.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold">Product Not Found</h1>
          <Link to="/" className="text-primary mt-4 block">Return Home</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 md:py-20">
        <Link to="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="rounded-2xl overflow-hidden bg-slate-100 aspect-square">
            <img 
              src={`https://images.unsplash.com/photo-1594488651083-023b93be82a1?q=80&w=1000&auto=format&fit=crop`} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-8">
            <div>
              <Badge className="mb-4">{product.category}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold">{product.name}</h1>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Available Models:</h3>
              <div className="flex flex-wrap gap-3">
                {product.models.map((model) => (
                  <div key={model} className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {model}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="flex-1 bg-primary text-lg h-14">
                  Request a Quote
                </Button>
                <Button size="lg" variant="outline" className="flex-1 text-lg h-14">
                  Download Brochure
                </Button>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Usually ships within 3-5 business days. 1-year warranty included.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
