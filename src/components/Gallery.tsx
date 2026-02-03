import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useCallback } from 'react';
import { ZoomIn } from 'lucide-react';
import ImageLightbox from './ImageLightbox';
import heroImg from '@/assets/hero-interior.jpg';
import kitchenImg from '@/assets/project-kitchen.jpg';
import bedroomImg from '@/assets/project-bedroom.jpg';
import livingImg from '@/assets/project-living.jpg';
import officeImg from '@/assets/project-office.jpg';
import ceilingImg from '@/assets/project-ceiling.jpg';
import wardrobeImg from '@/assets/project-wardrobe.jpg';
import showroomImg from '@/assets/about-showroom.jpg';

const galleryImages = [
  { src: heroImg, alt: 'Luxury living room design' },
  { src: kitchenImg, alt: 'Modern modular kitchen' },
  { src: bedroomImg, alt: 'Elegant master bedroom' },
  { src: livingImg, alt: 'Contemporary living space' },
  { src: officeImg, alt: 'Professional office interior' },
  { src: ceilingImg, alt: 'Designer false ceiling' },
  { src: wardrobeImg, alt: 'Walk-in wardrobe design' },
  { src: showroomImg, alt: 'Interior showroom' },
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, []);

  return (
    <>
      <section className="section-padding bg-background">
        <div className="container-custom">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-accent rounded-full text-sm font-medium text-primary mb-4">
              Gallery
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
              Design Inspiration
            </h2>
            <p className="text-muted-foreground text-lg">
              Browse through our collection of beautifully designed interiors 
              for inspiration for your next project.
            </p>
          </motion.div>

          {/* Gallery Grid */}
          <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onClick={() => openLightbox(index)}
                className={`relative overflow-hidden rounded-xl cursor-pointer image-reveal group ${
                  index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <div className="aspect-square">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-500 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                      <ZoomIn className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <ImageLightbox
        images={galleryImages}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </>
  );
};

export default Gallery;
