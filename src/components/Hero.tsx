import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-background overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary">
            🚀 Solution IA pour professionnels
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Votre Réceptionniste IA disponible 24/7
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Automatisez vos prises de rendez-vous et ne ratez plus jamais un client
          </p>

          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10">
            <div className="flex items-center gap-3 p-4 bg-card rounded-lg border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Réceptionniste IA 24/7</div>
                <div className="text-sm text-muted-foreground">Disponible en permanence</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-card rounded-lg border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Intégration Automatique</div>
                <div className="text-sm text-muted-foreground">Avec votre calendrier</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Essai Gratuit 14 jours
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Je suis intéressé
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-6">
            ✓ Sans engagement • ✓ Sans carte bancaire • ✓ Support gratuit
          </p>
        </div>
      </div>
    </section>
  );
};
