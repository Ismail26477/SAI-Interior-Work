import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';
import kitchenImg from '@/assets/project-kitchen.jpg';
import bedroomImg from '@/assets/project-bedroom.jpg';
import livingImg from '@/assets/project-living.jpg';
import officeImg from '@/assets/project-office.jpg';
import ceilingImg from '@/assets/project-ceiling.jpg';
import wardrobeImg from '@/assets/project-wardrobe.jpg';

const projects = [
  {
    title: '2BHK Complete Interior',
    location: 'Wakad, Pune',
    category: 'Residential',
    image: livingImg,
    size: 'large',
  },
  {
    title: 'Modern Modular Kitchen',
    location: 'Baner, Pune',
    category: 'Kitchen',
    image: kitchenImg,
    size: 'small',
  },
  {
    title: 'Luxury Master Bedroom',
    location: 'Hinjewadi, Pune',
    category: 'Bedroom',
    image: bedroomImg,
    size: 'small',
  },
  {
    title: 'Corporate Office Design',
    location: 'Kharadi, Pune',
    category: 'Commercial',
    image: officeImg,
    size: 'small',
  },
  {
    title: 'Designer False Ceiling',
    location: 'Wakad, Pune',
    category: 'Ceiling',
    image: ceilingImg,
    size: 'small',
  },
  {
    title: 'Walk-in Wardrobe',
    location: 'Aundh, Pune',
    category: 'Furniture',
    image: wardrobeImg,
    size: 'large',
  },
];

const filters = ['All', 'Residential', 'Kitchen', 'Bedroom', 'Commercial'];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-sm font-medium text-primary mb-4">
            Our Portfolio
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our collection of completed interior design projects across Pune. 
            Each space tells a unique story of style and functionality.
          </p>
        </motion.div>

        {/* Before/After Slider Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-3">
              Transformation Showcase
            </h3>
            <p className="text-muted-foreground">
              Drag the slider to see the before and after transformation
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <BeforeAfterSlider
              beforeImage={officeImg}
              afterImage={livingImg}
              beforeLabel="Before"
              afterLabel="After"
            />
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-primary text-primary-foreground shadow-gold'
                  : 'bg-card text-muted-foreground hover:bg-accent hover:text-foreground border border-border'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer image-reveal ${
                project.size === 'large' ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="aspect-[4/3] relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              </div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 bg-gold/20 backdrop-blur-sm rounded-full text-xs font-medium text-gold-light mb-3">
                  {project.category}
                </span>
                <h3 className="font-serif text-xl text-cream font-semibold mb-1 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <p className="text-cream/70 text-sm">{project.location}</p>
              </div>

              {/* Hover Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <ArrowUpRight className="w-5 h-5 text-primary" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
