import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import SectionWrapper from './SectionWrapper';
import SectionHeading from './SectionHeading';

export default function FAQSection({ title = 'Gyakori kérdések', items, alt = false }) {
  return (
    <SectionWrapper alt={alt}>
      <SectionHeading title={title} />
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {items.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-2xl border border-soft-border px-6 overflow-hidden">
              <AccordionTrigger className="text-left font-semibold text-graphite hover:text-deep-purple py-5 text-base">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </SectionWrapper>
  );
}