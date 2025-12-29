import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Heart } from "lucide-react";

const Always = () => {
  return (
    <Layout hideNav>
      <div className="min-h-screen flex flex-col items-center justify-center px-6 relative">
        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0, 0.4, 0],
                scale: [0.5, 1, 0.5],
                y: [-20, -100, -20],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              <Heart className="w-3 h-3 text-primary/30" fill="currentColor" />
            </motion.div>
          ))}
        </div>

        <div className="text-center max-w-xl mx-auto relative z-10">
          {/* Main text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-romantic text-foreground/80 mb-8 leading-loose"
          >
            This is only a small reflection
            <br />
            of how much you mean to me.
          </motion.p>

          {/* Heart */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="my-12"
          >
            <Heart className="w-10 h-10 mx-auto text-primary/50 animate-gentle-pulse" fill="currentColor" />
          </motion.div>

          {/* Closing word */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 2 }}
            className="font-handwritten text-4xl md:text-5xl text-primary"
          >
            Always.
          </motion.p>

          {/* Subtle date or year */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
            className="mt-16 text-muted-foreground/50 text-sm tracking-widest"
          >
            — {new Date().getFullYear()} —
          </motion.p>
        </div>

        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blush/20 to-transparent pointer-events-none" />
      </div>
    </Layout>
  );
};

export default Always;
