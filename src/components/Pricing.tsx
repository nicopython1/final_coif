import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const Pricing = () => {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Tarifs simples et transparents
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choisissez le plan qui correspond à vos besoins
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border-2 border-primary p-8 md:p-12 relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold">
              Le Plus Populaire
            </div>
            
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4">Professionnel</h3>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-5xl font-bold">79€</span>
                <span className="text-muted-foreground">/mois</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              {[
                "Appels illimités",
                "Intégration calendrier",
                "SMS de confirmation",
                "Support prioritaire",
                "Personnalisation avancée",
                "Rapports détaillés",
              ].map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="w-full text-lg">
              Commencer l'essai gratuit
            </Button>
            
            <p className="text-center text-sm text-muted-foreground mt-4">
              14 jours d'essai gratuit • Sans engagement
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
