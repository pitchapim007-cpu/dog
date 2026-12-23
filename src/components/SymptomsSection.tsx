import { useState } from 'react';
import { AlertTriangle, Clock } from 'lucide-react';
import { ANIMAL_SYMPTOM_STAGES, HUMAN_SYMPTOM_STAGES } from '../data/rabiesData';

type SymptomTab = 'human' | 'animal';

export function SymptomsSection() {
  const [activeTab, setActiveTab] = useState<SymptomTab>('human');
  const stages = activeTab === 'human' ? HUMAN_SYMPTOM_STAGES : ANIMAL_SYMPTOM_STAGES;

  return (
    <section
      id="symptoms"
      aria-labelledby="symptoms-heading"
      className="scroll-mt-20 py-16 md:py-24 bg-white border-y border-[#DBE3EC]"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0D7377] mb-2">
              ส่วนที่ 2 · อาการและการดำเนินโรค
            </p>
            <h2
              id="symptoms-heading"
              className="text-2xl md:text-4xl font-bold text-[#0B2545] tracking-tight"
            >
              สังเกตอาการผิดปกติตามระยะเวลา
            </h2>
            <p className="mt-3 text-base text-[#475C74] leading-relaxed">
              โรคพิษสุนัขบ้ามีระยะเวลาการแสดงอาการที่ชัดเจนทั้งในคนและสัตว์เลี้ยง เมื่อเข้าสู่ระยะอาการทางระบบประสาทจะมีความรุนแรงสูงและไม่สามารถรักษาให้หายได้
            </p>
          </div>

          <div
            role="tablist"
            aria-label="เลือกดูอาการในมนุษย์หรือสัตว์เลี้ยง"
            className="inline-flex p-1 bg-[#EEF2F6] rounded-xl self-start lg:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'human'}
              aria-controls="panel-symptoms"
              onClick={() => setActiveTab('human')}
              className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] ${
                activeTab === 'human'
                  ? 'bg-[#0B2545] text-white'
                  : 'text-[#334155] hover:text-[#0B2545]'
              }`}
            >
              อาการในมนุษย์
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'animal'}
              aria-controls="panel-symptoms"
              onClick={() => setActiveTab('animal')}
              className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] ${
                activeTab === 'animal'
                  ? 'bg-[#0B2545] text-white'
                  : 'text-[#334155] hover:text-[#0B2545]'
              }`}
            >
              อาการในสัตว์เลี้ยง
            </button>
          </div>
        </div>

        <div
          id="panel-symptoms"
          role="tabpanel"
          className="animate-soft-reveal"
          key={activeTab}
        >
          <div className="divide-y divide-[#DBE3EC] border-t border-b border-[#DBE3EC]">
            {stages.map((stage) => (
              <article
                key={stage.phase}
                className="py-7 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
              >
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm mb-2">
                    <span className="font-semibold text-[#0B2545]">{stage.phase}</span>
                    <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                    <span className="inline-flex items-center gap-1.5 text-[#0D7377] font-medium tabular-nums">
                      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {stage.timeframe}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0B2545] leading-snug">
                    {stage.title}
                  </h3>
                  {stage.critical && (
                    <p className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9B1C1C]">
                      <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>ระยะวิกฤต ต้องระวังสูงสุด</span>
                    </p>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <p className="text-base text-[#334155] leading-relaxed mb-4">
                    {stage.description}
                  </p>
                  <ul className="space-y-2.5 text-base text-[#10243E]">
                    {stage.signs.map((sign) => (
                      <li key={sign} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#0D7377] shrink-0"
                        />
                        <span className="leading-relaxed">{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div
            className={`mt-8 p-5 md:p-6 rounded-2xl border ${
              activeTab === 'animal'
                ? 'bg-[#FEF2F2] border-[#FECACA]'
                : 'bg-[#EDF7F7] border-[#C6E6E6]'
            }`}
          >
            {activeTab === 'animal' ? (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-bold text-[#9B1C1C] mb-1">
                    หลักการกักดูอาการสัตว์ 10 วัน
                  </h4>
                  <p className="text-sm md:text-base text-[#7F1D1D] leading-relaxed max-w-3xl">
                    หากสัตว์เลี้ยงที่รู้จักเจ้าของกัดคน ให้แยกกักสัตว์ไว้ในที่ปลอดภัยและสังเกตอาการนาน 10 วัน แต่ผู้ถูกกัด <strong>ห้ามรอดูอาการครบก่อนหาหมอ</strong> ต้องเริ่มล้างแผลและฉีดวัคซีนทันทีควบคู่กัน
                  </p>
                </div>
                <a
                  href="tel:1422"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#9B1C1C] text-white text-sm font-semibold hover:bg-[#7F1D1D] transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                >
                  แจ้งเหตุสงสัย 1422
                </a>
              </div>
            ) : (
              <div>
                <h4 className="text-base font-bold text-[#0A5C5F] mb-1">
                  ข้อควรจำสำคัญที่สุด
                </h4>
                <p className="text-sm md:text-base text-[#10243E] leading-relaxed">
                  ระยะฟักตัวเป็นช่วงเดียวที่คุณสามารถป้องกันโรคได้ 100% อย่าชะล่าใจแม้แผลจะเล็กหรือแห้งไปแล้ว หากเคยถูกสัตว์กัด ข่วน หรือเลียแผลเปิดแล้วไม่เคยฉีดวัคซีน ควรรีบปรึกษาแพทย์ทันที
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
