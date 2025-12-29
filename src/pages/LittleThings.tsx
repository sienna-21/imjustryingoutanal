import { motion } from "framer-motion";
import Layout from "@/components/Layout";

const LittleThings = () => {
  const things = [
    "The way you tilt your head when you're thinking",
    "How your voice gets softer when you're tired",
    "The small sigh you make when you're content",
    "How you remember the smallest details about people",
    "The way you hold a warm cup with both hands",
    "Your habit of fixing things that aren't yours to fix",
    "How you always make sure everyone is included",
    "The pause before you say something important",
    "Your gentle way of disagreeing",
    "How you find beauty in overlooked places",
    "The way you laugh at your own jokes",
    "Your handwriting — imperfect and entirely you",
    "How you love with your whole heart, quietly",
    "The look in your eyes when you're proud of something",
    "Your patience, even when I don't deserve it",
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
            <h1 className="heading-romantic text-foreground mb-4">The Little Things</h1>
            <p className="text-muted-foreground text-lg italic">What I notice about you</p>
            <div className="w-16 h-px bg-primary/30 mx-auto mt-6" />
          </motion.div>

          {/* List of little things */}
          <div className="max-w-xl mx-auto">
            {things.map((thing, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="py-6 border-b border-border/30 last:border-b-0"
              >
                <p className="text-romantic text-foreground/85 flex items-start gap-4">
                  <span className="text-primary/50 text-sm mt-1">✦</span>
                  <span>{thing}</span>
                </p>
              </motion.div>
            ))}
          </div>

          {/* Closing note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-center mt-20"
          >
            <p className="font-handwritten text-2xl text-primary/70">
              I could write a thousand more.
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default LittleThings;
