import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  NavigationMenu, 
  NavigationMenuContent, 
  NavigationMenuItem, 
  NavigationMenuLink, 
  NavigationMenuList, 
  NavigationMenuTrigger, 
  navigationMenuTriggerStyle 
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import content from "@/../website_content.json";

const Navbar = () => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/40"
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2 group">
          <motion.div 
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black"
          >
            V
          </motion.div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">
            VARSHA<span className="text-primary">AGRO</span>
          </span>
        </Link>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-2">
            {content.navigation.map((item) => (
              <NavigationMenuItem key={item.label}>
                {item.children ? (
                  <>
                    <NavigationMenuTrigger className="bg-transparent hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest">
                      {item.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-6 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-white rounded-2xl">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              to={child.path}
                              className={cn(
                                "group block select-none space-y-1 rounded-xl p-4 leading-none no-underline outline-none transition-all hover:bg-slate-50 hover:text-primary focus:bg-slate-50"
                              )}
                            >
                              <div className="text-sm font-bold leading-none mb-1">{child.label}</div>
                              <p className="line-clamp-2 text-xs leading-snug text-slate-500 group-hover:text-slate-600">
                                Premium agricultural solutions for {child.label.toLowerCase()}.
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <Link 
                    to={item.path}
                    className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest")}
                  >
                    {item.label}
                  </Link>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-4">
          <Link 
            to="/contact" 
            className="hidden md:inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-sm font-bold text-accent-foreground shadow-xl transition-all hover:bg-accent/90 hover:scale-105 active:scale-95"
          >
            Enquire Now
          </Link>
          <div className="md:hidden w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
             <div className="w-5 h-0.5 bg-slate-900 relative before:absolute before:-top-1.5 before:w-5 before:h-0.5 before:bg-slate-900 after:absolute after:top-1.5 after:w-5 after:h-0.5 after:bg-slate-900"></div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
