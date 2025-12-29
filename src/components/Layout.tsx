import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const navItems = [
  { path: "/", label: "For You" },
  { path: "/about", label: "About You" },
  { path: "/little-things", label: "Little Things" },
  { path: "/favorites", label: "Favorites" },
  { path: "/memories", label: "Memories" },
  { path: "/letter", label: "A Letter" },
];

interface LayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

const Layout = ({ children, hideNav = false }: LayoutProps) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="fixed inset-0 texture-paper pointer-events-none" />
      
      {/* Ambient gradient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blush/20 rounded-full blur-3xl animate-drift" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-lavender/20 rounded-full blur-3xl animate-drift animation-delay-1000" />
      </div>

      {/* Navigation */}
      {!hideNav && (
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/30"
        >
          <div className="romantic-container py-4">
            <ul className="flex flex-wrap justify-center gap-4 md:gap-8">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`
                      font-serif text-sm md:text-base tracking-wider transition-all duration-500
                      ${location.pathname === item.path 
                        ? "text-primary" 
                        : "text-muted-foreground hover:text-foreground"
                      }
                    `}
                  >
                    <span className="link-romantic">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.nav>
      )}

      {/* Main content */}
      <main className={`relative z-10 ${!hideNav ? "pt-20" : ""}`}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

export default Layout;
