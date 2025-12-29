import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const Letter = () => {
  const letterParagraphs = [
    "If you're reading this, it means another year has passed — another year of knowing you, loving you, and being grateful that you exist.",
    "I wanted to give you something that couldn't be bought, something that comes from no one else but me. This website, these words, this effort — it's all for you.",
    "I don't always say everything I feel. Sometimes words feel too small, too clumsy to carry the weight of what I mean. But I hope you feel it anyway — in the way I listen, in the way I stay, in the small things I do without saying why.",
    "You make my world softer. You make me want to be better — not for you, but because of you. Because someone like you deserves someone who tries.",
    "I don't know what the future holds. I can't promise perfection. But I can promise presence. I can promise that I will keep choosing you, keep showing up, keep holding your hand through whatever comes.",
    "Happy birthday, my love. Not because this day is special by itself — but because it's the day you began. And that beginning changed everything for me.",
    "Thank you for being born. Thank you for being you.",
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
            className="text-center mb-16"
          >
            <h1 className="heading-romantic text-foreground mb-4">Today</h1>
            <p className="font-handwritten text-2xl text-primary">A letter for you</p>
            <div className="w-16 h-px bg-primary/30 mx-auto mt-6" />
          </motion.div>

          {/* Letter content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            <div className="card-romantic p-8 md:p-12 relative">
              {/* Decorative corner */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/20" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/20" />

              {/* Greeting */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="font-handwritten text-2xl text-primary mb-8"
              >
                My dearest,
              </motion.p>

              {/* Letter body */}
              <div className="space-y-6">
                {letterParagraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.15 }}
                    className="text-romantic text-foreground/90 leading-loose"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Signature */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2 }}
                className="mt-12 text-right"
              >
                <p className="font-handwritten text-2xl text-primary">
                  With all my love,
                </p>
                <p className="font-handwritten text-3xl text-primary mt-2">
                  Always yours
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Link to closing */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="text-center mt-16"
          >
            <Link 
              to="/always" 
              className="inline-block text-muted-foreground hover:text-primary transition-colors duration-500"
            >
              <span className="text-sm tracking-widest">continue →</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Letter;
