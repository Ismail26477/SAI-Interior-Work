import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How much does interior design cost in Pune?',
    answer: 'Interior design costs in Pune typically range from ₹800 to ₹2,500 per square foot depending on the scope, materials, and finishes chosen. For a 2BHK apartment, complete interior work usually costs between ₹4-8 lakhs. We offer customized packages to suit every budget with no compromise on quality.',
  },
  {
    question: 'How long does it take to complete interior work?',
    answer: 'The timeline depends on the project scope. A single room typically takes 2-3 weeks, while a complete 2BHK interior takes 45-60 days. A full 3BHK project usually requires 60-90 days. We provide a detailed timeline during our initial consultation and stick to committed deadlines.',
  },
  {
    question: 'Do you provide 3D designs before starting work?',
    answer: 'Yes! We provide detailed 3D visualizations of your space before any work begins. This helps you see exactly how your finished interiors will look, allowing you to make changes and approve designs before we proceed with execution. We use the latest software for photorealistic renders.',
  },
  {
    question: 'What areas in Pune do you serve?',
    answer: 'We primarily serve Wakad, Baner, Hinjewadi, Aundh, Pimpri-Chinchwad, and surrounding areas in Pune. Our showroom is located in Wakad where you can visit to see material samples and discuss your project. We also take projects across Pune city.',
  },
  {
    question: 'Do you handle both design and execution?',
    answer: 'Yes, we are a full-service interior design firm. We handle everything from initial design concepts and 3D visualization to material procurement, carpentry work, electrical work, painting, and final installation. This end-to-end approach ensures quality control and hassle-free experience.',
  },
  {
    question: 'What warranty do you provide on interior work?',
    answer: 'We provide a 5-year warranty on all modular furniture and carpentry work. This covers manufacturing defects, hardware functionality, and finish quality. We also offer annual maintenance contracts for keeping your interiors in perfect condition.',
  },
  {
    question: 'Can I visit your showroom to see material samples?',
    answer: 'Absolutely! We encourage all clients to visit our showroom in Wakad, Pune. You can see and touch various material samples including laminates, veneers, fabrics, hardware, and finishes. This helps you make informed decisions about your interior design choices.',
  },
  {
    question: 'Do you work on weekends or after office hours?',
    answer: 'Yes, we understand that many clients are busy during weekdays. We are available for site visits and consultations on weekends by appointment. Our showroom is open Monday to Saturday from 10 AM to 7 PM, and we can arrange Sunday meetings upon request.',
  },
];

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-sm font-medium text-primary mb-4">
            FAQs
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Find answers to common questions about our interior design services, 
            pricing, and process.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-lg transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="https://wa.me/919876543210?text=Hi, I have a question about your interior design services"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-gold"
          >
            Ask Us on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
