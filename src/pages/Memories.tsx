import { motion } from "framer-motion";
import Layout from "@/components/Layout";

const Memories = () => {
  const memories = [
    {
      moment: "The First Conversation",
      description: "I didn't know then that this would become the beginning of everything. But something in the way you spoke — thoughtful, genuine — made me want to listen. And I haven't stopped since.",
    },
    {
      moment: "The First Laugh We Shared",
      description: "It wasn't even that funny. But the way you laughed made me feel like we'd known each other for years. Like we already shared an inside joke the world would never understand.",
    },
    {
      moment: "That Quiet Evening",
      description: "We weren't doing anything special. Just sitting, talking, existing in the same space. But I remember thinking — this is what peace feels like.",
    },
    {
      moment: "When You Trusted Me",
      description: "You let me see something you don't show everyone. I hope you know I hold it carefully, and I always will.",
    },
    {
      moment: "A Walk That Felt Like Forever",
      description: "We lost track of time. The world was moving around us, but we weren't in a rush. I'd walk anywhere if it meant walking beside you.",
    },
    {
      moment: "The Moment I Knew",
      description: "There wasn't a single dramatic realization. It was quiet, like sunrise. One day I just looked at you and thought — this is the person I want in all my days.",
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
            <h1 className="heading-romantic text-foreground mb-4">Us</h1>
            <p className="text-muted-foreground text-lg italic">Moments I hold close</p>
            <div className="w-16 h-px bg-primary/30 mx-auto mt-6" />
          </motion.div>

          {/* Timeline */}
          <div className="max-w-2xl mx-auto relative">
            {/* Vertical line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border/50 transform md:-translate-x-1/2" />

            {memories.map((memory, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative pl-8 md:pl-0 pb-16 last:pb-0 ${
                  index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto"
                }`}
              >
                {/* Dot on timeline */}
                <div 
                  className={`absolute left-0 md:left-1/2 top-2 w-3 h-3 rounded-full bg-primary/40 transform md:-translate-x-1/2 border-2 border-background`}
                />

                <div className={`${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <h3 className="font-serif text-xl text-foreground mb-3">{memory.moment}</h3>
                  <p className="text-romantic text-muted-foreground leading-relaxed">
                    {memory.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Closing */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-center mt-24"
          >
            <p className="font-handwritten text-2xl text-primary/70">
              And there will be so many more.
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Memories;
