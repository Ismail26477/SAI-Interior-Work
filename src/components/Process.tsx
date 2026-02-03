import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Ruler, Palette, Hammer, Home } from 'lucide-react';

const steps = [
  {
    icon: MapPin,
    step: '01',
    title: 'Site Visit',
    description: 'We visit your location to understand the space, your requirements, and discuss initial ideas.',
  },
  {
    icon: Ruler,
    step: '02',
    title: '2D/3D Design Planning',
    description: 'Our designers create detailed 2D layouts and stunning 3D visualizations of your dream space.',
  },
  {
    icon: Palette,
    step: '03',
    title: 'Material Selection',
    description: 'Choose from our premium collection of materials, finishes, and color schemes at our showroom.',
  },
  {
    icon: Hammer,
    step: '04',
    title: 'Execution',
    description: 'Our skilled craftsmen bring the design to life with precision and attention to every detail.',
  },
  {
    icon: Home,
    step: '05',
    title: 'Final Handover',
    description: 'Quality check, final touches, and handover of your beautifully transformed space.',
  },
];

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="process" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-sm font-medium text-primary mb-4">
            Our Process
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            How We Work
          </h2>
          <p className="text-muted-foreground text-lg">
            A streamlined 5-step process that ensures your project is completed 
            on time, within budget, and beyond expectations.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div ref={ref} className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-border" />
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative text-center group"
              >
                {/* Icon Circle */}
                <div className="relative mx-auto mb-6">
                  <div className="w-20 h-20 rounded-full bg-card border-2 border-border group-hover:border-primary flex items-center justify-center mx-auto transition-all duration-500 shadow-soft group-hover:shadow-gold relative z-10">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
