import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle } from 'lucide-react';
import aboutImage from '@/assets/about-showroom.jpg';

const highlights = [
  'Expert in Modular Kitchen Design',
  'Specialized Bedroom & Living Room Interiors',
  'Commercial Office & Showroom Design',
  'Premium Quality Materials & Execution',
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-large">
              <img
                src={aboutImage}
                alt="SAI Interior showroom"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-large"
            >
              <div className="text-center">
                <div className="font-serif text-4xl text-primary font-bold">10+</div>
                <div className="text-sm text-muted-foreground mt-1">Years of Excellence</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-sm font-medium text-primary mb-4">
              About Us
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 leading-tight">
              Creating Beautiful Spaces With{' '}
              <span className="text-primary">Passion & Precision</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Welcome to <strong className="text-foreground">SAI Interior Work</strong>, led by Abbhi Bhardwaj. 
              With over a decade of experience, we specialize in transforming ordinary spaces into 
              extraordinary living environments. From concept to completion, we handle every aspect 
              of interior design and execution.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Serving Wakad, Baner, Hinjewadi, and all of Pune, we've completed 500+ residential 
              and commercial projects. Our commitment to quality materials, innovative designs, 
              and timely delivery has made us a trusted name in interior design.
            </p>

            {/* Highlights */}
            <ul className="space-y-4 mb-8">
              {highlights.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-lg">
                AB
              </div>
              <div>
                <div className="font-semibold text-foreground">Abbhi Bhardwaj</div>
                <div className="text-sm text-muted-foreground">Founder & Lead Designer</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
