import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const CTA = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message envoyé !",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à transformer votre gestion de rendez-vous ?
            </h2>
            <p className="text-xl text-muted-foreground">
              Contactez-nous pour une démonstration personnalisée
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Contactez-nous</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input placeholder="Votre nom" required />
                <Input type="email" placeholder="Votre email" required />
                <Input type="tel" placeholder="Votre téléphone" />
                <Textarea
                  placeholder="Votre message"
                  rows={5}
                  required
                />
                <Button type="submit" size="lg" className="w-full">
                  Envoyer le message
                </Button>
              </form>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Informations de contact</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Email</div>
                    <a
                      href="mailto:contact@coiffureai.fr"
                      className="text-muted-foreground hover:text-primary"
                    >
                      contact@coiffureai.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">WhatsApp</div>
                    <a
                      href="https://wa.me/33123456789"
                      className="text-muted-foreground hover:text-primary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +33 1 23 45 67 89
                    </a>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-lg p-6 mt-8">
                  <h4 className="font-semibold mb-2">Horaires de support</h4>
                  <p className="text-muted-foreground text-sm">
                    Du lundi au vendredi : 9h - 18h
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Réponse sous 24h maximum
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
