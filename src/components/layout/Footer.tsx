import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import content from "@/../website_content.json";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-white/5">
      <div className="container mx-auto px-4 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Bio */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-black text-xs">V</div>
              <span className="text-xl font-black tracking-tighter text-white">
                VARSHA<span className="text-primary">AGRO</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500">
              Transforming Indian agriculture through precision engineering and farmer-centric innovation since 2014. 
              Our machines are built to endure and perform.
            </p>
            <div className="flex space-x-4">
              {content.company.social?.facebook && (
                <Link to={content.company.social.facebook} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                  <Facebook size={18} />
                </Link>
              )}
              {content.company.social?.instagram && (
                <Link to={content.company.social.instagram} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                  <Instagram size={18} />
                </Link>
              )}
              {content.company.social?.linkedin && (
                <Link to={content.company.social.linkedin} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                  <Linkedin size={18} />
                </Link>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8">
            <h3 className="mb-6 text-xs font-black uppercase tracking-[0.2em] text-white">Navigation</h3>
            <ul className="space-y-3 text-sm">
              {content.navigation.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="hover:text-primary transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all mr-0 group-hover:mr-2"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-6 text-xs font-black uppercase tracking-[0.2em] text-white">Key Products</h3>
            <ul className="space-y-3 text-sm">
              {content.products.map((product) => (
                <li key={product.id}>
                  <Link to={`/products/${product.id}`} className="hover:text-primary transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all mr-0 group-hover:mr-2"></span>
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-6 text-xs font-black uppercase tracking-[0.2em] text-white">Get in Touch</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3 group">
                <MapPin size={18} className="text-primary shrink-0 transition-transform group-hover:scale-110" />
                <span className="text-slate-500 group-hover:text-slate-300 transition-colors">{content.company.headOffice.address}</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Phone size={18} className="text-primary shrink-0 transition-transform group-hover:scale-110" />
                <span className="text-slate-500 group-hover:text-slate-300 transition-colors">{content.company.headOffice.phone}</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Mail size={18} className="text-primary shrink-0 transition-transform group-hover:scale-110" />
                <span className="text-slate-500 group-hover:text-slate-300 transition-colors">{content.company.headOffice.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-600">
          <p>© {new Date().getFullYear()} {content.company.name}. Excellence in Engineering.</p>
          <div className="flex gap-6">
             <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
             <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
