import React from 'react';
import { ShaderAnimation } from "@/components/ui/shader-animation";
import { MenuItemCard } from "@/components/ui/menu-item-card";
import { TestimonialStack, Testimonial } from "@/components/ui/glass-testimonial-swiper";
import { Users, Calendar, ThumbsUp, ShieldCheck, Clock, Share, Star, MapPin } from 'lucide-react';

const menuItems = [
  {
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
    isVegetarian: true,
    name: "8H Special Pizza",
    price: 320,
    originalPrice: 400,
    quantity: "Medium (8 Slices)",
    prepTimeInMinutes: 20,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1552611052-d59a0d9741bc?q=80&w=1000&auto=format&fit=crop",
    isVegetarian: true,
    name: "Dragon Rolls",
    price: 180,
    originalPrice: 240,
    quantity: "6 Pieces",
    prepTimeInMinutes: 12,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop",
    isVegetarian: true,
    name: "Chinese Sizzler Platter",
    price: 380,
    originalPrice: 450,
    quantity: "Serves 2",
    prepTimeInMinutes: 25,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1000&auto=format&fit=crop",
    isVegetarian: true,
    name: "Premium Herb Salad",
    price: 150,
    originalPrice: 200,
    quantity: "1 Portion",
    prepTimeInMinutes: 8,
  },
];

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    initials: 'AS',
    name: 'Abhiranjan Sharma',
    role: 'Local Guide',
    quote: "This is definitely the underrated place in this Area. The prices are competitive. The ambience is great with AC indoors and ample sitting space. The quality of the food is fine.",
    tags: [{ text: 'FEATURED', type: 'featured' }, { text: 'Agra', type: 'default' }],
    stats: [{ icon: Star, text: '5.0' }, { icon: Calendar, text: '2 years ago' }],
    avatarGradient: 'linear-gradient(135deg, #10b981, #059669)',
  },
  {
    id: 2,
    initials: 'F2',
    name: 'Foodie247',
    role: 'Top Reviewer',
    quote: "Pros - The service is top notch. They made a generous exception of arranging seating on the ground floor for our group of 5. Very tasty food. Really enjoyed my friend's birthday.",
    tags: [{ text: 'Verified', type: 'default' }],
    stats: [{ icon: ThumbsUp, text: 'Helpful' }, { icon: Clock, text: '1 week ago' }],
    avatarGradient: 'linear-gradient(135deg, #3b82f6, #6366f1)',
  }
];

export default function CafeApp() {
  return (
    <div className="dark min-h-screen bg-background text-foreground selection:bg-primary/30">
      
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ShaderAnimation />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-7xl md:text-9xl font-extrabold tracking-tighter text-white drop-shadow-2xl">
              8 HERBS <br/>
              <span className="text-4xl md:text-6xl font-light text-white/70">एट हर्ब्स कैफे</span>
            </h1>
            <p className="mt-6 text-lg md:text-2xl text-white/80 max-w-2xl mx-auto">
              Where Nature's Best Herbs Meet Agra's Finest Flavors.
            </p>
            <div className="mt-10 flex gap-4 justify-center">
               <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:scale-105 transition">Explore Menu</button>
               <button className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full font-bold hover:bg-white/20 transition">Get Directions</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Popular Delights</h2>
          <p className="text-muted-foreground mt-4">Crafted with fresh ingredients and our signature eight herbs.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <MenuItemCard
              key={index}
              {...item}
              onAdd={() => console.log(`Added ${item.name} to cart`)}
            />
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-24 overflow-hidden">
         <div className="absolute inset-0 bg-cover bg-bottom opacity-20"
              style={{ backgroundImage: 'url("https://res.cloudinary.com/drhx7imeb/image/upload/v1756215257/gradient-optimized_nfrakk.svg")' }} />
         <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">What Our Guests Say</h2>
            <TestimonialStack testimonials={testimonialsData} />
         </div>
      </section>

      {/* Footer / Location */}
      <footer className="py-16 border-t border-border">
         <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
               <h3 className="text-2xl font-bold text-primary">8 HERBS</h3>
               <p className="text-muted-foreground mt-2 flex items-center gap-2">
                 <MapPin className="w-4 h-4" /> No. 21, emporium block, Sanjay Palace, Agra, UP
               </p>
            </div>
            <div className="text-center md:text-right">
               <p>© 2026 Eight Herbs Cafe. All Rights Reserved.</p>
               <p className="text-xs text-muted-foreground mt-1">Open 11:00 AM - 11:00 PM</p>
            </div>
         </div>
      </footer>
    </div>
  );
}
