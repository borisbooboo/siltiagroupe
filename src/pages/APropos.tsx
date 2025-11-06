import { Target, Eye, Award, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { Card, CardContent } from "@/components/ui/card";
import aboutImage from "@/assets/about.jpg";

const APropos = () => {
  const values = [
    {
      icon: <Target size={32} />,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque projet et service que nous offrons à nos clients.",
    },
    {
      icon: <Eye size={32} />,
      title: "Innovation",
      description: "L'innovation est au cœur de notre stratégie pour rester leader dans tous nos secteurs.",
    },
    {
      icon: <Award size={32} />,
      title: "Qualité",
      description: "La qualité de nos produits et services est notre priorité absolue.",
    },
    {
      icon: <Users size={32} />,
      title: "Engagement",
      description: "Nous sommes engagés envers la satisfaction de nos clients et le développement de notre communauté.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0">
          <img
            src={aboutImage}
            alt="À propos de SILTIA GROUPE"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 to-foreground/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-background mb-4 animate-fade-in-up">
            À Propos de Nous
          </h1>
          <p className="text-xl text-background/90 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            L'histoire d'une entreprise d'excellence au service du Cameroun
          </p>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Notre Histoire</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                SILTIA GROUPE est née de la vision ambitieuse de notre PDG, <span className="font-semibold text-accent">SILTIA UAGIDE</span>, 
                qui a su identifier les opportunités dans divers secteurs de l'économie camerounaise. 
                Basée à AKWA-NORD, au cœur de Douala, notre entreprise est devenue une référence 
                en matière d'excellence et d'innovation multisectorielle.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Au fil des années, nous avons développé notre expertise dans plus de 15 secteurs d'activité, 
                allant du commerce général à l'immobilier, en passant par la restauration, le transport, 
                et bien d'autres domaines. Cette diversification nous permet d'offrir des solutions 
                complètes et intégrées à nos clients.
              </p>
              <p className="text-lg leading-relaxed">
                Aujourd'hui, SILTIA GROUPE est reconnue pour son professionnalisme, sa fiabilité 
                et son engagement envers l'excellence. Nous continuons à innover et à nous développer 
                pour mieux servir nos clients et contribuer au développement économique du Cameroun.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Notre Vision & Mission */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
                  <Eye size={32} className="text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Notre Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Devenir le leader incontesté de l'excellence multisectorielle en Afrique Centrale, 
                  en offrant des solutions innovantes et de qualité supérieure dans tous nos domaines d'activité. 
                  Nous aspirons à être la référence en matière de professionnalisme et de satisfaction client.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-6">
                  <Target size={32} className="text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Notre Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Fournir des produits et services de qualité exceptionnelle à nos clients, 
                  tout en contribuant au développement économique et social du Cameroun. 
                  Nous nous engageons à créer de la valeur durable pour toutes nos parties prenantes 
                  à travers l'innovation, l'excellence et l'intégrité.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Nos Valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="text-center border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 text-white">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-gradient-to-br from-primary via-accent to-secondary text-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Leadership Visionnaire</h2>
            <p className="text-xl mb-4 text-background/90">
              Sous la direction de <span className="font-bold">SILTIA UAGIDE</span>, notre PDG
            </p>
            <p className="text-lg leading-relaxed text-background/80">
              SILTIA GROUPE bénéficie d'une vision stratégique claire et d'un leadership exemplaire. 
              Notre PDG a su guider l'entreprise à travers les défis du marché, tout en maintenant 
              notre engagement envers l'excellence et l'innovation. Sa passion pour le développement 
              économique du Cameroun et son dévouement envers la satisfaction client sont au cœur 
              de notre succès.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default APropos;
