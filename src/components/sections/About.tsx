import { motion } from 'framer-motion';
import { Code, Palette, Zap, Users } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: "MERN Stack Development",
    description: "Full-stack expertise in MongoDB, Express.js, React.js, and Node.js with hands-on experience in RESTful APIs."
  },
  {
    icon: Palette,
    title: "AI Integration",
    description: "Familiar with LLMs and integrating AI into web applications for intelligent user experiences."
  },
  {
    icon: Zap,
    title: "Secure Solutions",
    description: "Building secure, scalable applications with JWT authentication and vulnerability assessment expertise."
  },
  {
    icon: Users,
    title: "Clean Code Practices",
    description: "Passionate about clean code, agile methodologies, and building maintainable software solutions."
  }
];

export const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Fresh Computer Science graduate and Software Engineer from University of Central Punjab, skilled in the MERN stack 
            with hands-on experience in RESTful APIs, responsive UIs, and full-stack development. 
            Passionate about AI integration, clean code, and building secure, scalable solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="glass-card p-6 text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-2xl flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">4+</div>
              <div className="text-muted-foreground">Major Projects</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">2025</div>
              <div className="text-muted-foreground">Graduate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">MERN</div>
              <div className="text-muted-foreground">Stack Expert</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">AI</div>
              <div className="text-muted-foreground">Integration</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};