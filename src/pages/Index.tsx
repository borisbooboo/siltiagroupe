import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, Truck, ShoppingBag, Home, Users, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ActivityCard from "@/components/ActivityCard";
import heroImage from "@/assets/hero-building.jpg";
import importExport from "@/assets/import-export.jpg";
import immobilier from "@/assets/immobilier.jpg";
import location from "@/assets/location.jpg";
import restaurant from "@/assets/restaurant.jpg";
import prestation from "@/assets/prestation.jpg";
import logosiltia2 from "@/assets/logosiltia2.jpg";

const Index = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const featuredActivities = [
     {
      title: "notre identité",
      description: "chaque couleur et chaque forme traduisent la diversité de nos activités et notre détermination. Impacter positivement chaque secteur dans lequel nous évoluons.",
      image: logosiltia2,
      icon: <Truck size={24} />,
    },
    {
      title: "Import-Export",
      description: "Commerce international de premier plan, facilitant les échanges commerciaux entre le Cameroun et le monde entier.",
      image: importExport,
      icon: <Truck size={24} />,
    },
    {
      title: "Immobilier",
      description: "Développement et gestion de propriétés haut de gamme, offrant des solutions immobilières innovantes.",
      image: immobilier,
      icon: <Building2 size={24} />,
    },
    {
      title: "Véhicules",
      description: "Vente et location de véhicules de qualité, avec un service client exceptionnel.",
      image: location,
      icon: <ShoppingBag size={24} />,
    },
    {
      title: "Restauration",
      description: "Services de restauration premium, snack-bar moderne et événementiel de prestige.",
      image: restaurant,
      icon: <Utensils size={24} />,
    },
    {
      title: "Prestations de Services",
      description: "Solutions professionnelles adaptées à vos besoins, de la comptabilité au stylisme.",
      image: prestation,
      icon: <Users size={24} />,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="SILTIA GROUPE Building"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/50" />
        </div>
        
        <div className={`relative z-10 container mx-auto px-4 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-7xl font-bold text-background mb-6 animate-fade-in-up">
            SILTIA GROUPE
          </h1>
          <p className="text-xl md:text-2xl text-background/90 mb-4 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Excellence Multisectorielle au Cameroun
          </p>
          <p className="text-lg text-background/80 mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Leader dans le commerce, l'immobilier, le transport, la restauration et bien plus encore.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link to="/activites">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:shadow-2xl transition-all text-lg px-8">
                Découvrir nos activités
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-foreground transition-all text-lg px-8 font-semibold">
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-background/50 rounded-full p-1">
            <div className="w-1.5 h-3 bg-background/50 rounded-full mx-auto animate-pulse" />
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Bienvenue chez SILTIA GROUPE
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Basée à AKWA-NORD à Douala, SILTIA GROUPE est une entreprise camerounaise multisectorielle 
              qui se distingue par son excellence, son innovation et son engagement envers la satisfaction client. 
              Sous la direction visionnaire de notre PDG, <span className="font-semibold text-accent">SILTIA UAGIDE</span>, 
              nous opérons dans plus de 15 secteurs d'activité, offrant des solutions complètes et de qualité supérieure.
            </p>
            <Link to="/a-propos">
              <Button variant="outline" size="lg" className="group">
                En savoir plus
                <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Activities */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nos Activités Principales</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez l'étendue de notre expertise à travers nos principaux secteurs d'activité
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredActivities.map((activity, index) => (
              <div
                key={activity.title}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ActivityCard {...activity} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/activites">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent">
                Voir toutes nos activités
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-accent to-secondary text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Prêt à collaborer avec nous ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-background/90">
            Contactez-nous dès aujourd'hui pour discuter de votre projet et découvrir comment 
            SILTIA GROUPE peut vous accompagner vers le succès.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all text-lg px-8 font-semibold shadow-lg">
              Commencer maintenant
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
