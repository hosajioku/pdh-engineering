'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'

const faqs = [
  {
    question: 'Is this product covered by a warranty?',
    answer: 'Yes, all products come with manufacturer warranty. Warranty periods vary by product and brand — please check the specifications section for details.',
  },
  {
    question: 'Can PDH Engineering install this product?',
    answer: 'Yes, our team can supply and professionally install this product as part of our related services. Contact us for a comprehensive quote.',
  },
  {
    question: 'Do you offer volume discounts?',
    answer: 'Yes, we offer competitive pricing for bulk orders and ongoing supply agreements. Please contact our sales team for a customized quotation.',
  },
  {
    question: 'What is the lead time for this product?',
    answer: 'Lead times vary by product and availability. Standard items are typically available within 1-2 weeks. Please inquire for current stock status.',
  },
  {
    question: 'Can I get a copy of the product datasheet?',
    answer: 'Yes, product datasheets and manuals are available in the Downloads section on this page.',
  },
]

export function ProductFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <Section id="faq">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Got Questions?
          </p>
          <h2 className="text-h1 md:text-display-l">Frequently Asked Questions</h2>
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-border-light bg-white overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex items-center justify-between w-full px-6 py-4 text-left transition-colors hover:bg-background-alt"
                aria-expanded={openIndex === i}
                aria-controls={`product-faq-answer-${i}`}
              >
                <span className="text-h4 pr-4">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    'size-5 shrink-0 text-text-secondary transition-transform duration-200',
                    openIndex === i && 'rotate-180',
                  )}
                />
              </button>
              <div
                id={`product-faq-answer-${i}`}
                role="region"
                className={cn(
                  'transition-all duration-200 overflow-hidden',
                  openIndex === i ? 'max-h-96' : 'max-h-0',
                )}
              >
                <p className="px-6 pb-4 text-body text-text-secondary">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
