import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How long does a project take?',
    answer: 'Project timelines vary based on complexity. A simple website typically takes 2-4 weeks, while a full web application can take 2-3 months. We provide a detailed timeline during the planning phase and keep you updated throughout development.',
  },
  {
    question: 'How much does a website cost?',
    answer: 'Every project is unique, so we provide custom quotes based on your specific requirements. A basic business website typically starts around $3,000, while custom web applications begin at $10,000. We offer a free consultation to understand your needs and provide an accurate estimate.',
  },
  {
    question: 'Do you provide maintenance?',
    answer: 'Yes, we offer comprehensive maintenance packages that include security updates, performance optimization, bug fixes, and feature enhancements. We believe in long-term partnerships and offer flexible support plans tailored to your needs.',
  },
  {
    question: 'Can you redesign an existing website?',
    answer: 'Absolutely. We specialize in modernizing legacy websites while preserving your SEO rankings and user base. We analyze your current site, understand what works, and create an improved version that better serves your business goals.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-dark-50 dark:bg-dark-900/50">
      <div className="container-padding">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-sm font-medium text-primary-600 dark:text-primary-400 mb-4">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white mb-4">
              Common Questions
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300">
              Find answers to frequently asked questions. Need something else? Reach out anytime.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="glass-card overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left group"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-medium text-dark-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-dark-400 dark:text-dark-500 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-6 text-dark-600 dark:text-dark-300 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
