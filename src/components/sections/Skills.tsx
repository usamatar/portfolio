import { motion } from 'framer-motion';

const skills = [
  { name: "JavaScript (ES6+)", level: 90, category: "Language" },
  { name: "React.js", level: 85, category: "Frontend" },
  { name: "Node.js", level: 85, category: "Backend" },
  { name: "Express.js", level: 85, category: "Backend" },
  { name: "MongoDB", level: 80, category: "Database" },
  { name: "Python", level: 80, category: "Language" },
  { name: "C++", level: 75, category: "Language" },
  { name: "Django", level: 75, category: "Backend" },
  { name: "Redux", level: 75, category: "Frontend" },
  { name: "HTML5", level: 90, category: "Frontend" },
  { name: "CSS3", level: 85, category: "Frontend" },
  { name: "JWT Authentication", level: 80, category: "Security" },
  { name: "RESTful APIs", level: 85, category: "API" },
];

const categories = [
  { name: "Frontend", color: "from-purple-500 to-pink-500" },
  { name: "Backend", color: "from-blue-500 to-cyan-500" },
  { name: "Language", color: "from-green-500 to-teal-500" },
  { name: "Database", color: "from-indigo-500 to-purple-500" },
  { name: "Security", color: "from-red-500 to-orange-500" },
  { name: "API", color: "from-pink-500 to-rose-500" },
];

export const Skills = () => {
  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.name === category);
    return cat ? cat.color : "from-gray-500 to-gray-600";
  };

  return (
    <section id="skills" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks that I use 
            to create exceptional digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 group hover:shadow-glow transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-foreground">{skill.name}</h3>
                <span className="text-sm text-muted-foreground">{skill.category}</span>
              </div>
              
              <div className="relative">
                <div className="w-full bg-muted/50 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                    className={`h-full bg-gradient-to-r ${getCategoryColor(skill.category)} rounded-full relative`}
                  >
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                  </motion.div>
                </div>
                <span className="absolute right-0 top-4 text-sm font-medium text-primary">
                  {skill.level}%
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold mb-8 text-foreground">
            Additional Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["Git", "GitHub", "VS Code", "Postman", "Chrome DevTools", "Agile Methodology", "AI Integration"].map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 glass-card text-sm font-medium hover:text-primary transition-colors duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};