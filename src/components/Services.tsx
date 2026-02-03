import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  UtensilsCrossed, 
  Bed, 
  Sofa, 
  Building2, 
  Lightbulb, 
  LayoutGrid 
} from 'lucide-react';

const services = [
  {
    icon: UtensilsCrossed,
    title: 'Modular Kitchen Design',
    description: 'Custom modular kitchens with smart storage, premium finishes, and ergonomic layouts for modern living.',
  },
  {
    icon: Bed,
    title: 'Bedroom Interior',
    description: 'Cozy and elegant bedroom designs with custom wardrobes, lighting, and personalized décor solutions.',
  },
  {
    icon: Sofa,
    title: 'Living Room Interior',
    description: 'Stunning living spaces with comfortable seating, TV units, and sophisticated design elements.',
  },
  {
    icon: Building2,
    title: 'Office & Showroom Interior',
    description: 'Professional workspace designs that boost productivity and leave lasting impressions on clients.',
  },
  {
    icon: Lightbulb,
    title: 'False Ceiling & Lighting',
    description: 'Contemporary ceiling designs with ambient lighting solutions to transform your space atmosphere.',
  },
  {
    icon: LayoutGrid,
    title: 'Custom Furniture & Wardrobes',
    description: 'Bespoke furniture pieces and wardrobes crafted to perfectly fit your space and style preferences.',
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-sm font-medium text-primary mb-4">
            Our Services
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Complete Interior Design Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            From concept to completion, we offer comprehensive interior design services 
            tailored to your unique vision and lifestyle needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-card p-8 rounded-2xl border border-border hover:border-primary/30 transition-all duration-500 hover-lift cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
