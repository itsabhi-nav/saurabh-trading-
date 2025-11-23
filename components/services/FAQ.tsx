"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is the minimum order quantity for wholesale?",
    answer: "For wholesale pricing, the minimum order value should be ₹50,000. However, we have special starter packs for new retailers."
  },
  {
    question: "Do you provide GST invoices?",
    answer: "Yes, 100% GST invoices are provided for all B2B transactions, allowing you to claim input tax credit."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 14-day return policy for defective items. Products must be in original packaging with all accessories."
  },
  {
    question: "Do you deliver to rural areas in Jharkhand?",
    answer: "Yes, our logistics network covers all districts and major rural hubs across Jharkhand."
  },
  {
    question: "Can I pay via credit card on delivery?",
    answer: "Currently, we accept Cash and UPI on delivery. Credit card payments can be made online before dispatch."
  }
];

export function FAQ() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border border-white/10 rounded-xl px-6 bg-white/5">
              <AccordionTrigger className="text-lg font-medium hover:text-neon-blue transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
