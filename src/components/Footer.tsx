import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">C</span>
              </div>
              <span className="font-bold text-xl">CoiffureAI</span>
            </div>
            <p className="text-muted-foreground text-sm">
              La solution IA pour automatiser vos prises de rendez-vous
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Produit</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#features" className="hover:text-primary">
                  Fonctionnalités
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-primary">
                  Tarifs
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#contact" className="hover:text-primary">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  Centre d'aide
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>contact@coiffureai.fr</li>
              <li>+33 1 23 45 67 89</li>
              <li className="flex gap-3 mt-4">
                <a href="#" className="hover:text-primary">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="hover:text-primary">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="hover:text-primary">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="hover:text-primary">
                  <Instagram className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 CoiffureAI. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">
              Mentions légales
            </a>
            <a href="#" className="hover:text-primary">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-primary">
              CGU
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
