import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ_DATA = [
  {
    question: "Cos'è esattamente la massoterapia?",
    answer: "La massoterapia è una pratica terapeutica basata sul massaggio manuale dei tessuti molli (muscoli, tendini, legamenti). È volta a migliorare la circolazione, alleviare il dolore muscolare e favorire il recupero funzionale."
  },
  {
    question: "Ho bisogno di una impegnativa del medico?",
    answer: "Non è strettamente necessaria per accedere ai massaggi, ma una valutazione medica preventiva è sempre consigliata, specialmente in caso di patologie croniche, infiammazioni acute o dolori persistenti."
  },
  {
    question: "Cosa devo portare o indossare per la seduta?",
    answer: "Consigliamo abiti comodi e facili da togliere. Durante il trattamento sarai coperto da teli per garantire la tua privacy. Se possiedi referti medici recenti, portarli con te aiuterà a definire meglio il percorso terapeutico."
  },
  {
    question: "Il massaggio decontratturante è doloroso?",
    answer: "Può essere percepita un'intensità maggiore durante la lavorazione delle fibre muscolari contratte, ma la pressione viene sempre adattata alla tua soglia di tolleranza per assicurare un beneficio reale senza traumi."
  },
  {
    question: "Quanto dura solitamente una seduta?",
    answer: "Una seduta tipica dura tra i 45 e i 60 minuti. Questo tempo permette una valutazione iniziale dello stato dei tessuti e un trattamento approfondito delle zone interessate."
  },
  {
    question: "Esistono controindicazioni al massaggio?",
    answer: "Sì, alcune condizioni come stati febbrili, infiammazioni acute, traumi recenti o particolari patologie circolatorie richiedono cautela o sono controindicate. Valuteremo ogni caso durante il primo colloquio conoscitivo."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  // JSON-LD Schema for SEO & AI (ChatGPT/SearchGPT/Perplexity)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_DATA.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <section id="faq" className="w-full pt-14 pb-20 md:pt-24 md:pb-48 lg:pt-32 lg:pb-56 px-6 lg:px-16" style={{ backgroundColor: '#f6f8f6' }}>
      {/* Schema Markup Injection */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 px-6 py-2 rounded-full mb-8 shadow-sm"
            style={{ backgroundColor: '#f6f8f6', border: '1px solid rgba(0, 134, 138, 0.1)' }}
          >
            <HelpCircle size={14} className="text-[#00868a]" />
            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#00868a] uppercase">
              Supporto & Informazioni
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-black font-medium mb-4"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              lineHeight: '1.1',
              letterSpacing: '-0.02em'
            }}
          >
            Domande frequenti
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-stone-500 text-lg max-w-2xl"
          >
            Tutto quello che c'è da sapere sui nostri trattamenti per il tuo recupero funzionale e il tuo benessere.
          </motion.p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white rounded-[1.5rem] border border-stone-200/60 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button 
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 md:px-8 md:py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="text-black font-medium text-base md:text-xl group-hover:text-[#00868a] transition-colors">
                    {faq.question}
                  </span>
                  <div className={`w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#00868a]' : ''}`}>
                    <ChevronDown size={20} className={isOpen ? 'text-white' : 'text-[#00868a]'} />
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                    >
                      <div className="px-6 md:px-8 pb-6 md:pb-8 text-stone-600 leading-relaxed text-sm md:text-lg max-w-[95%] md:max-w-[90%]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
