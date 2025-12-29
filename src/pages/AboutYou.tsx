import { motion } from "framer-motion";
import Layout from "@/components/Layout";

const AboutYou = () => {
  const paragraphs = [
    {
      text: "There's something about the way you exist in this world that I can't quite put into words. It's in the small things — the way you pause before you speak, making sure your words carry meaning. The way your eyes soften when you talk about something you love.",
      delay: 0.2,
    },
    {
      text: "Your kindness isn't loud. It doesn't demand attention or applause. It's quiet, steady, like morning light filling a room before anyone notices. You give without keeping score. You listen without waiting for your turn to speak.",
      delay: 0.4,
    },
    {
      text: "I've watched you comfort others with such grace, holding space for their pain without trying to fix it, just being there. That's rare. That's you.",
      delay: 0.6,
    },
    {
      text: "Your laugh — it's one of my favorite sounds. Not because it's perfect, but because it's real. It comes from somewhere deep, somewhere honest. When you laugh, the whole room feels lighter.",
      delay: 0.8,
    },
    {
      text: "You have this way of making ordinary moments feel safe. A quiet evening becomes a memory. A simple conversation becomes something I want to keep. You don't try to be extraordinary — you just are, by being exactly who you are.",
      delay: 1.0,
    },
  ];

  const quotes = [
    { text: "You make ordinary moments feel safe.", position: "after-2" },
    { text: "When you laugh, the whole room feels lighter.", position: "after-4" },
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
            <h1 className="heading-romantic text-foreground mb-4">Who You Are</h1>
            <div className="w-16 h-px bg-primary/30 mx-auto" />
          </motion.div>

          {/* Letter content */}
          <div className="max-w-2xl mx-auto space-y-12">
            {paragraphs.map((para, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: para.delay }}
              >
                <p className="text-romantic text-foreground/90">{para.text}</p>
                
                {/* Quote after certain paragraphs */}
                {index === 1 && (
                  <motion.blockquote
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-12 mb-12 pl-6 border-l-2 border-primary/30"
                  >
                    <p className="quote-romantic">{quotes[0].text}</p>
                  </motion.blockquote>
                )}
                
                {index === 3 && (
                  <motion.blockquote
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-12 mb-12 pl-6 border-l-2 border-primary/30"
                  >
                    <p className="quote-romantic">{quotes[1].text}</p>
                  </motion.blockquote>
                )}
              </motion.div>
            ))}
          </div>

          {/* Closing */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-center mt-24"
          >
            <p className="font-handwritten text-2xl text-primary/70">
              This is who you are to me.
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutYou;
