import { Phone, Calendar, MessageSquare, CheckCircle } from "lucide-react";

export const Process = () => {
  const steps = [
    {
      icon: Phone,
      title: "Appel du client",
      description: "Votre client appelle pour prendre rendez-vous",
    },
    {
      icon: MessageSquare,
      title: "L'IA répond",
      description: "Notre IA répond instantanément et comprend la demande",
    },
    {
      icon: Calendar,
      title: "Recherche de créneaux",
      description: "L'IA consulte votre agenda et propose des créneaux disponibles",
    },
    {
      icon: CheckCircle,
      title: "Confirmation",
      description: "Le rendez-vous est confirmé et ajouté automatiquement",
    },
  ];

  return (
    <section id="process" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Un processus simple en 4 étapes pour automatiser vos réservations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-card p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                {index + 1}
              </div>
              <div className="mt-4 mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-center">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
