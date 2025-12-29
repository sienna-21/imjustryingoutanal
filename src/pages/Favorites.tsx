import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Flower2, Palette, Music, Film, Utensils, Coffee } from "lucide-react";

const Favorites = () => {
  const favorites = [
    {
      icon: Utensils,
      title: "Your Favorite Foods",
      items: ["Pasta with creamy sauce", "Fresh strawberries", "Warm chocolate cake"],
      note: "I love how your eyes light up at the first bite.",
      color: "bg-rose/20",
    },
    {
      icon: Flower2,
      title: "Your Flowers",
      items: ["Peonies", "White roses", "Lavender"],
      note: "They remind me of you — soft, beautiful, timeless.",
      color: "bg-lavender/30",
    },
    {
      icon: Palette,
      title: "Your Color",
      items: ["Soft dusty rose", "Warm cream", "Gentle blush"],
      note: "The world looks warmer in the colors you love.",
      color: "bg-blush/30",
    },
    {
      icon: Coffee,
      title: "Your Comforts",
      items: ["A warm blanket", "Rainy afternoons", "Quiet mornings"],
      note: "These are the moments I want to share with you.",
      color: "bg-champagne/20",
    },
    {
      icon: Music,
      title: "Your Music",
      items: ["Soft acoustic melodies", "Songs with meaning", "Voices that feel like home"],
      note: "Every song you love tells me more about your soul.",
      color: "bg-accent/50",
    },
    {
      icon: Film,
      title: "Your Stories",
      items: ["Romance with depth", "Characters who grow", "Endings that stay with you"],
      note: "You love stories that matter — just like ours.",
      color: "bg-secondary",
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen py-20 md:py-32">
        <div className="romantic-container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-20"
          >
            <h1 className="heading-romantic text-foreground mb-4">The Things You Love</h1>
            <p className="text-muted-foreground text-lg italic">Because I notice every one</p>
            <div className="w-16 h-px bg-primary/30 mx-auto mt-6" />
          </motion.div>

          {/* Favorites grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {favorites.map((favorite, index) => {
              const Icon = favorite.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  className="card-romantic group"
                >
                  <div className={`w-12 h-12 rounded-full ${favorite.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="w-5 h-5 text-foreground/60" />
                  </div>
                  
                  <h3 className="font-serif text-xl text-foreground mb-4">{favorite.title}</h3>
                  
                  <ul className="space-y-2 mb-6">
                    {favorite.items.map((item, i) => (
                      <li key={i} className="text-muted-foreground flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary/40" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  <p className="font-handwritten text-lg text-primary/70 italic">
                    {favorite.note}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Favorites;
