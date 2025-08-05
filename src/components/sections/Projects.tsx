import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: "SubSync - Authentication & Subscription System",
    description: "Developed secure RESTful APIs for user authentication, authorization, and subscription workflows using Express.js and MongoDB with JWT-based middleware and role-based access control.",
    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?w=600&h=400&fit=crop",
    tech: ["Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/usamatar/SubSync",
    live: "https://github.com/usamatar/SubSync"
  },
  {
    title: "AI Nexus - AI-Powered Chatbot",
    description: "Full-stack AI chatbot application using MERN stack with real-time user interactions, intuitive responsive chat interface, and seamless AI-driven conversations.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    tech: ["React", "Node.js", "MongoDB", "AI APIs"],
    github: "https://github.com/usamatar/AI-NEXUS--MERN-",
    live: "https://github.com/usamatar/AI-NEXUS--MERN-"
  },
  {
    title: "ReAct Agent - AI Query Processing",
    description: "AI-driven query processing system with real-time tool execution, context-aware memory management, and Groq API integration for advanced reasoning and natural language understanding.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop",
    tech: ["Python", "Groq API", "AI/ML", "NLP"],
    github: "https://github.com/usamatar/ReAct-Agent",
    live: "https://github.com/usamatar/ReAct-Agent"
  },
  {
    title: "Vulnerability Assessment Tool",
    description: "Security assessment tool using Python and Django for automated vulnerability scanning. Detects SQL Injection, XSS, LFI, RFI with AI-driven remediation strategies and detailed security reports.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
    tech: ["Python", "Django", "Security", "AI"],
    github: "https://github.com/usamatar/Final-Year-Project",
    live: "https://github.com/usamatar/Final-Year-Project"
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of my recent work, featuring cutting-edge technologies and 
            innovative solutions that push the boundaries of web development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="glass-card overflow-hidden group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-primary/50 hover:bg-primary/10"
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button 
                    size="sm"
                    className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    onClick={() => window.open(project.live, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Project
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary/50 hover:bg-primary/10 px-8 py-3"
          >
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
};