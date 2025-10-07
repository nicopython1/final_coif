import { Clock, TrendingUp, Smile, Headphones } from "lucide-react";

export const Benefits = () => {
  const benefits = [
    {
      icon: Clock,
      title: "Gagnez du temps",
      description: "Fini les appels répétitifs, concentrez-vous sur votre cœur de métier",
    },
    {
      icon: TrendingUp,
      title: "Augmentez vos revenus",
      description: "Ne ratez plus jamais un rendez-vous, même hors horaires d'ouverture",
    },
    {
      icon: Smile,
      title: "Simple à utiliser",
      description: "Configuration en 5 minutes, aucune compétence technique requise",
    },
    {
      icon: Headphones,
      title: "Support dédié",
      description: "Notre équipe vous accompagne à chaque étape",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pourquoi choisir CoiffureAI ?
            </h2>
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card rounded-xl border shadow-lg p-8">
            <div className="aspect-video bg-muted/50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-muted-foreground">Dashboard Preview</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
