import { Play } from "lucide-react";

export const VideoDemo = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Découvrez CoiffureAI en action
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Regardez comment notre IA gère les réservations en temps réel
          </p>
          
          <div className="relative bg-card rounded-xl border shadow-2xl overflow-hidden aspect-video">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <button className="w-20 h-20 bg-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                <Play className="w-10 h-10 text-primary-foreground ml-1" fill="currentColor" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10 text-left">
            <div className="bg-card p-6 rounded-lg border">
              <div className="font-semibold mb-2">📞 Réponse instantanée</div>
              <p className="text-sm text-muted-foreground">L'IA répond en moins d'une seconde</p>
            </div>
            <div className="bg-card p-6 rounded-lg border">
              <div className="font-semibold mb-2">🗓️ Gestion intelligente</div>
              <p className="text-sm text-muted-foreground">Consultation automatique de l'agenda</p>
            </div>
            <div className="bg-card p-6 rounded-lg border">
              <div className="font-semibold mb-2">✅ Confirmation SMS</div>
              <p className="text-sm text-muted-foreground">Rappels automatiques envoyés</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
