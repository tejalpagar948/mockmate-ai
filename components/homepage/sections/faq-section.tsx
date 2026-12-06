'use client';

import { useState } from 'react';
import FaqItem from '../elements/faqitem';
import { FAQS } from '../utils/constants';

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-16 bg-warm-white py-20">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6">
        <div className="flex flex-col gap-2 text-center">
          <p className="font-plex text-label-sm font-semibold uppercase text-accent">
            FAQ
          </p>
          <h2 className="font-display text-headline-md font-bold text-charcoal lg:text-headline-lg">
            Questions, answered.
          </h2>
        </div>

        <div className="flex flex-col gap-2">
          {FAQS.map((item, i) => (
            <FaqItem
              key={item.q}
              question={item.q}
              answer={item.a}
              isOpen={openFaq === i}
              onToggle={() => setOpenFaq(openFaq === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
