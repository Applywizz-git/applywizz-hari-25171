import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SiPython, SiTableau } from 'react-icons/si';
import { HiDatabase, HiChartBar, HiTrendingUp, HiCloud } from 'react-icons/hi';

const projects = [
  {
    title: 'Demand & Supply Planning Optimization',
    description: 'Built a demand and supply planning model using Advanced Excel (Pivot Tables, Power Query) and forecasting techniques, improving planning accuracy and supporting better material allocation decisions. Integrated SAP ERP data with Power BI dashboards to track inventory levels, procurement cycles, and logistics operations.',
    image: '/project1.png',
    icon: HiTrendingUp,
    technologies: ['Power BI', 'SAP ERP', 'Advanced Excel', 'Power Query', 'Forecasting'],
    gradient: 'from-primary to-amber-700',
    highlights: ['Improved planning accuracy', 'Material allocation support', '20% reporting delay reduction'],
  },
  {
    title: 'Procurement & Inventory Analytics Dashboard',
    description: 'Designed a procurement and inventory analytics solution using Tableau and Excel to analyze vendor management performance and material spend, improving supplier evaluation and procurement efficiency. Performed cost analysis and inventory optimization using ERP based data analysis.',
    image: '/project2.png',
    icon: HiChartBar,
    technologies: ['Tableau', 'Advanced Excel', 'SAP ERP', 'Cost Analysis', 'Vendor Management'],
    gradient: 'from-secondary to-primary',
    highlights: ['Supplier evaluation', 'Procurement efficiency', '25% reporting time reduction'],
  },
];

const techIcons: { [key: string]: React.ElementType } = {
  'Power BI': HiChartBar,
  'SQL Server': HiDatabase,
  'Python': SiPython,
  'Tableau': SiTableau,
  'Azure': HiCloud,
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div
        className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
        }}
        transition={{ duration: 15, repeat: Infinity }}
      />
      
      <div className="container mx-auto relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle mx-auto">
            Impactful data solutions delivering real business value
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="glass rounded-3xl overflow-hidden card-hover group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              {/* Image Header */}
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-60`} />
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-xl font-heading font-bold text-white leading-tight">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {project.highlights.map((highlight, hIndex) => (
                    <motion.div
                      key={hIndex}
                      className="text-center p-3 rounded-xl bg-muted/50"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + index * 0.2 + hIndex * 0.1 }}
                    >
                      <HiTrendingUp className="w-5 h-5 mx-auto mb-1 text-primary" />
                      <span className="text-xs text-foreground font-medium">{highlight}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => {
                    const Icon = techIcons[tech];
                    return (
                      <motion.span
                        key={techIndex}
                        className="tech-badge flex items-center gap-1.5"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.5 + index * 0.2 + techIndex * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {Icon && <Icon className="text-xs" />}
                        {tech}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
