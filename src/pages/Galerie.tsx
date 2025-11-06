import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import heroBuilding from "@/assets/hero-building.jpg";
import importExport from "@/assets/import-export.jpg";
import immobilier from "@/assets/immobilier.jpg";
import location from "@/assets/location.jpg";
import meubles from "@/assets/meubles.jpg";
import restaurant from "@/assets/restaurant.jpg";
import transport from "@/assets/transport.jpg";
import agriculture from "@/assets/agriculture.jpg";
import commerce from "@/assets/commerce.jpg";
import about from "@/assets/about.jpg";
import logosiltia from "@/assets/logosiltia.jpg";


const Galerie = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: heroBuilding, alt: "Siège SILTIA GROUPE", category: "Infrastructure" },
    { src: importExport, alt: "Import-Export", category: "Commerce" },
    { src: immobilier, alt: "Immobilier", category: "Immobilier" },
    { src: location, alt: "vehicules", category: "Automobile" },
    { src: meubles, alt: "Meubles", category: "Mobilier" },
    { src: restaurant, alt: "Restauration", category: "restaurant" },
    { src: transport, alt: "Transport", category: "Logistique" },
    { src: agriculture, alt: "Agriculture", category: "Agriculture" },
    { src: commerce, alt: "commerce", category: "Services" },
    { src: about, alt: "Équipe", category: "Entreprise" },
    { src: logosiltia, alt: "Identité", category: "Entreprise" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0">
          <img
            src={about}
            alt="Notre galerie"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/85 to-secondary/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-background mb-6 animate-fade-in-up">
            Notre Galerie
          </h1>
          <p className="text-xl md:text-2xl text-background/95 max-w-3xl mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Découvrez SILTIA GROUPE en images à travers nos activités
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer animate-fade-in-up hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedImage(image.src)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary to-accent text-background text-sm font-bold rounded-full mb-3 w-fit shadow-lg">
                    {image.category}
                  </span>
                  <h3 className="text-2xl font-bold text-background">{image.alt}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Image agrandie"
              className="w-full h-auto"
            />
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Galerie;
