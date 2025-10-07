import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQ = () => {
  const faqs = [
    {
      question: "Comment l'IA comprend-elle les demandes de mes clients ?",
      answer:
        "Notre IA utilise les dernières technologies de traitement du langage naturel pour comprendre les demandes de vos clients, même avec des formulations différentes.",
    },
    {
      question: "Puis-je personnaliser les réponses de l'IA ?",
      answer:
        "Absolument ! Vous pouvez personnaliser le vocabulaire, le ton et les procédures de réservation selon vos besoins spécifiques.",
    },
    {
      question: "Quels calendriers sont compatibles ?",
      answer:
        "CoiffureAI s'intègre avec Google Calendar, Outlook, Apple Calendar et la plupart des systèmes de gestion de salon.",
    },
    {
      question: "Combien de temps faut-il pour configurer le système ?",
      answer:
        "La configuration initiale prend environ 5 minutes. Notre équipe vous accompagne pour une mise en place optimale.",
    },
    {
      question: "Quels résultats puis-je attendre ?",
      answer:
        "Nos clients constatent en moyenne une augmentation de 30% des réservations et une réduction de 80% du temps passé au téléphone.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Questions fréquentes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tout ce que vous devez savoir sur CoiffureAI
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
