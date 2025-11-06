import {
  Building2,
  Truck,
  Home,
  ShoppingBag,
  Car,
  Sofa,
  Utensils,
  Bus,
  Users,
  Sprout,
  Plane,
  Calculator,
  Video,
  Wrench,
  UtensilsCrossed,
  Music,
  Scissors,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ActivityCard from "@/components/ActivityCard";
import importExport from "@/assets/import-export.jpg";
import immobilier from "@/assets/immobilier.jpg";
import vehicules from "@/assets/vehicules.jpg";
import meubles from "@/assets/meubles.jpg";
import restauration from "@/assets/restauration.jpg";
import transport from "@/assets/transport.jpg";
import agriculture from "@/assets/agriculture.jpg";
import services from "@/assets/services.jpg";
import commerce from "@/assets/commerce.jpg";
import brocante from "@/assets/brocante.jpg";
import friperie from "@/assets/friperie.jpg";
import location from "@/assets/location.jpg";
import electromenager from "@/assets/electromenager.jpg";
import prestation from "@/assets/prestation.jpg";
import immigration from "@/assets/immigration.jpg";
import comptabiliter from "@/assets/comptabiliter.jpg";
import audiovisuel from "@/assets/audiovisuel.jpg";
import mecanique from "@/assets/mecanique.jpg";
import bar from "@/assets/Bar.jpg";
import boite from "@/assets/boite.jpg";
import stylisme from "@/assets/stylisme.jpg";
import restaurant from "@/assets/restaurant.jpg";

const Activites = () => {
  const activities = [
    {
      title: "Commerce Général",
      description: "Distribution de produits variés de qualité pour répondre aux besoins de notre clientèle diversifiée.",
      image: commerce,
      icon: <ShoppingBag size={24} />,
    },
    {
      title: "Import-Export",
      description: "Facilitateur de commerce international, nous connectons le Cameroun aux marchés mondiaux avec efficacité.",
      image: importExport,
      icon: <Truck size={24} />,
    },
    {
      title: "Immobilier",
      description: "Développement, vente et gestion de propriétés résidentielles et commerciales haut de gamme.",
      image: immobilier,
      icon: <Building2 size={24} />,
    },
    {
      title: "Brocante",
      description: "Articles d'occasion de qualité, une seconde vie pour vos biens avec notre service de brocante professionnel.",
      image: brocante,
      icon: <Home size={24} />,
    },
    {
      title: "Friperie",
      description: "Vêtements et accessoires de seconde main soigneusement sélectionnés pour tous les budgets.",
      image: friperie,
      icon: <ShoppingBag size={24} />,
    },
    {
      title: "Vente & Location de Véhicules",
      description: "Large gamme de véhicules neufs et d'occasion, avec options de location flexible.",
      image: location,
      icon: <Car size={24} />,
    },
    {
      title: "Meubles",
      description: "Mobilier moderne et élégant pour votre maison ou bureau, alliant design et fonctionnalité.",
      image: meubles,
      icon: <Sofa size={24} />,
    },
    {
      title: "Électroménager",
      description: "Équipements électroménagers de marques reconnues pour votre confort quotidien.",
      image: electromenager,
      icon: <Home size={24} />,
    },
    {
      title: "Alimentation & Restauration",
      description: "Produits alimentaires de qualité et services de restauration pour tous vos événements.",
      image: restaurant,
      icon: <Utensils size={24} />,
    },
    {
      title: "Transport",
      description: "Solutions de transport fiables et professionnelles pour personnes et marchandises.",
      image: transport,
      icon: <Bus size={24} />,
    },
    {
      title: "Prestations de Services",
      description: "Services professionnels variés adaptés à vos besoins spécifiques.",
      image: prestation,
      icon: <Users size={24} />,
    },
    {
      title: "Agriculture",
      description: "Production agricole durable et fourniture de produits frais de qualité.",
      image: agriculture,
      icon: <Sprout size={24} />,
    },
    {
      title: "Immigration",
      description: "Accompagnement et conseil en matière de démarches d'immigration et de voyage.",
      image: immigration,
      icon: <Plane size={24} />,
    },
    {
      title: "Comptabilité & Finance",
      description: "Services comptables et financiers professionnels pour entreprises et particuliers.",
      image: comptabiliter,
      icon: <Calculator size={24} />,
    },
    {
      title: "Audiovisuel",
      description: "Production et services audiovisuels de qualité professionnelle pour tous vos projets.",
      image: audiovisuel,
      icon: <Video size={24} />,
    },
    {
      title: "Mécanique Générale",
      description: "Réparation et entretien de véhicules et équipements par des techniciens qualifiés.",
      image: mecanique,
      icon: <Wrench size={24} />,
    },
    {
      title: "Service Traiteur",
      description: "Prestations traiteur haut de gamme pour vos événements professionnels et personnels.",
      image: restauration,
      icon: <UtensilsCrossed size={24} />,
    },
    {
      title: "Snack-bar",
      description: "Espace convivial offrant restauration rapide et boissons dans une ambiance moderne.",
      image: bar,
      icon: <Utensils size={24} />,
    },
    {
      title: "Boîte de Nuit",
      description: "Lieu de divertissement nocturne premium avec ambiance festive et service de qualité.",
      image: boite,
      icon: <Music size={24} />,
    },
    {
      title: "Stylisme & Modélisme",
      description: "Création de mode sur mesure et conseil en style pour une élégance unique.",
      image: stylisme,
      icon: <Scissors size={24} />,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0">
          <img
            src={prestation}
            alt="Nos activités"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-foreground/75" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-background mb-6 animate-fade-in-up">
            Nos Activités
          </h1>
          <p className="text-xl md:text-2xl text-background/95 max-w-3xl mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Plus de 20 secteurs d'activité pour servir votre excellence
          </p>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              SILTIA GROUPE opère dans plus de 15 secteurs d'activité, offrant une gamme complète 
              de produits et services de qualité supérieure. Découvrez l'étendue de notre expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <div
                key={activity.title}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ActivityCard {...activity} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-foreground to-foreground/90 text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Intéressé par nos services ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-background/90">
            Contactez-nous pour discuter de vos besoins et découvrir comment nous pouvons vous aider.
          </p>
          <a href="/contact" className="inline-block">
            <button className="px-8 py-4 bg-gradient-to-r from-primary to-accent rounded-lg font-semibold text-lg hover:shadow-2xl transition-all">
              Nous contacter
            </button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Activites;
