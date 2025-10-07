import { Clock, CalendarSync, Settings } from "lucide-react";

export const Features = () => {
  const features = [
    {
      icon: Clock,
      title: "Disponible 24/7",
      description: "Votre assistant IA ne dort jamais et répond à tous vos clients",
    },
    {
      icon: CalendarSync,
      title: "Synchronisation calendrier",
      description: "Intégration automatique avec Google Calendar, Outlook et autres",
    },
    {
      icon: Settings,
      title: "Personnalisation complète",
      description: "Adaptez l'IA à votre vocabulaire et vos procédures",
    },
  ];

  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Fonctionnalités avancées
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour gérer vos rendez-vous
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-xl border shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
