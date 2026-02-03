import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    location: 'Wakad, Pune',
    project: '3BHK Interior',
    rating: 5,
    text: 'SAI Interior exceeded all our expectations! The modular kitchen and living room design transformed our apartment completely. Highly professional team and excellent execution.',
  },
  {
    name: 'Priya Kulkarni',
    location: 'Baner, Pune',
    project: 'Master Bedroom',
    rating: 5,
    text: 'Abbhi and his team did an amazing job with our bedroom interior. The attention to detail, quality of materials, and on-time delivery was impressive. Truly premium service!',
  },
  {
    name: 'Amit Deshmukh',
    location: 'Hinjewadi, Pune',
    project: 'Office Interior',
    rating: 5,
    text: 'Our corporate office looks stunning now. The team understood our brand requirements perfectly and delivered a space that impresses every client who walks in.',
  },
  {
    name: 'Sneha Patil',
    location: 'Aundh, Pune',
    project: '2BHK Complete',
    rating: 5,
    text: 'From false ceiling to modular wardrobe, everything was done perfectly. The 3D designs helped us visualize exactly what we wanted. Best interior designers in Pune!',
  },
  {
    name: 'Vikram Joshi',
    location: 'Kharadi, Pune',
    project: 'Kitchen Renovation',
    rating: 5,
    text: 'The modular kitchen design is both beautiful and functional. Great storage solutions and premium finish. The team was very cooperative throughout the project.',
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="testimonials" className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-sm font-medium text-primary mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. Here's what our happy clients 
            have to say about their experience with SAI Interior Work.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card p-8 rounded-2xl border border-border relative hover-lift"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-accent" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary font-serif font-bold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.project} • {testimonial.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Second Row */}
        <div className="grid md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
          {testimonials.slice(3, 5).map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="bg-card p-8 rounded-2xl border border-border relative hover-lift"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-accent" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary font-serif font-bold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.project} • {testimonial.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
