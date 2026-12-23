import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/rabiesData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 py-16 md:py-24 bg-white border-t border-[#DBE3EC]"
    >
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="mb-10">
          <p className="text-sm font-semibold text-[#0D7377] mb-2">
            ส่วนที่ 5 · มุมความรู้และคำถามพบบ่อย
          </p>
          <h2
            id="faq-heading"
            className="text-2xl md:text-4xl font-bold text-[#0B2545] tracking-tight"
          >
            คลายข้อสงสัยที่คนไทยถามบ่อย
          </h2>
        </div>

        <div className="divide-y divide-[#DBE3EC] border-t border-b border-[#DBE3EC]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 md:py-6 flex items-start justify-between gap-6 text-left group"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#0D7377] mb-1">
                        {item.category}
                      </p>
                      <span className="text-lg md:text-xl font-bold text-[#0B2545] group-hover:text-[#0D7377] transition-colors leading-snug block">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#475C74] shrink-0 mt-1.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0D7377]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    className="pb-6 pr-8 text-base text-[#475C74] leading-relaxed animate-soft-reveal"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
