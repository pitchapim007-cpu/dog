import { useState } from 'react';
import { AlertCircle, CheckCircle2, Phone, ShieldAlert } from 'lucide-react';
import { ASSETS, DO_NOT_ACTIONS, FIRST_AID_STEPS } from '../data/rabiesData';
import { evaluateExposureCategory, type ExposureLevel } from '../utils/rabiesLogic';
import { ResilientImage } from './ResilientImage';

const LEVELS: ExposureLevel[] = [1, 2, 3];

export function FirstAidSection() {
  const [selectedLevel, setSelectedLevel] = useState<ExposureLevel>(3);
  const guidance = evaluateExposureCategory(selectedLevel);

  return (
    <section
      id="first-aid"
      aria-labelledby="first-aid-heading"
      className="scroll-mt-20 py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-12">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#9B1C1C] mb-2">
                ส่วนที่ 3 · วิธีปฏิบัติฉุกเฉินเมื่อถูกกัดหรือข่วน
              </p>
              <h2
                id="first-aid-heading"
                className="text-2xl md:text-4xl font-bold text-[#0B2545] tracking-tight mb-4"
              >
                3 ขั้นตอนสำคัญที่ช่วยชีวิตได้ทันทีหลังเกิดเหตุ
              </h2>
              <p className="text-base text-[#475C74] leading-relaxed max-w-2xl mb-8">
                เมื่อถูกสุนัข แมว หรือสัตว์เลี้ยงลูกด้วยนมกัด ข่วน หรือเลียบริเวณแผลเปิด การปฐมพยาบาลเบื้องต้นที่ถูกต้องช่วยลดความเสี่ยงของการติดเชื้อได้มหาศาลก่อนถึงมือแพทย์
              </p>
            </div>

            <ol className="space-y-6">
              {FIRST_AID_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="bg-white border border-[#DBE3EC] rounded-2xl p-5 md:p-6 flex gap-5 items-start"
                >
                  <span
                    className="font-mono tabular-nums text-lg font-semibold text-[#0B2545] bg-[#EEF2F6] w-11 h-11 rounded-xl inline-flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#0D7377] mb-1 tabular-nums">
                      {item.duration}
                    </p>
                    <h3 className="text-lg md:text-xl font-bold text-[#0B2545] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-base text-[#475C74] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden border border-[#DBE3EC] bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={ASSETS.firstAidWash}
                  alt="ภาพสาธิตการล้างแผลด้วยน้ำสะอาดไหลผ่านและฟอกสบู่อย่างทั่วถึง"
                  fallbackLabel="ล้างแผลด้วยน้ำสะอาดและสบู่อย่างน้อย 15 นาที"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-sm font-semibold text-[#0B2545] mb-1">
                  ทำไมต้องล้างนาน 15 นาที?
                </p>
                <p className="text-sm text-[#475C74] leading-relaxed">
                  น้ำสะอาดช่วยชะล้างเชื้อออกจากร่องแผล ส่วนฟองสบู่ช่วยทำลายเยื่อหุ้มไขมันของไวรัสพิษสุนัขบ้าได้โดยตรง ควรล้างเบา ๆ อย่างต่อเนื่องไม่ขัดถูรุนแรง
                </p>
              </div>
            </div>

            <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-5 md:p-6 flex-1">
              <div className="flex items-center gap-2 text-[#9B1C1C] font-bold text-base mb-4">
                <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3>ข้อห้ามที่ไม่ควรทำหลังถูกกัด</h3>
              </div>
              <ul className="space-y-3 text-sm md:text-base text-[#7F1D1D]">
                {DO_NOT_ACTIONS.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C81E1E] shrink-0"
                    />
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#DBE3EC] rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-[#0B2545]">
                ประเมินระดับความเสี่ยงบาดแผลเบื้องต้น (เกณฑ์องค์การอนามัยโลก)
              </h3>
              <p className="text-sm md:text-base text-[#475C74] mt-1">
                เลือกลักษณะการสัมผัสเพื่อดูแนวทางการรักษาเบื้องต้น ก่อนให้แพทย์ตรวจยืนยันจริง
              </p>
            </div>
            <div
              role="group"
              aria-label="เลือกระดับบาดแผล"
              className="inline-flex p-1 bg-[#EEF2F6] rounded-xl self-start md:self-auto shrink-0"
            >
              {LEVELS.map((level) => {
                const active = selectedLevel === level;
                return (
                  <button
                    key={level}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] tabular-nums ${
                      active
                        ? level === 3
                          ? 'bg-[#9B1C1C] text-white'
                          : level === 2
                          ? 'bg-[#92400E] text-white'
                          : 'bg-[#0D7377] text-white'
                        : 'text-[#334155] hover:text-[#0B2545]'
                    }`}
                  >
                    ระดับ {level}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="exposure-result"
            className={`rounded-xl p-5 md:p-6 border animate-soft-reveal ${
              guidance.urgencyTone === 'high'
                ? 'bg-[#FEF2F2] border-[#FECACA]'
                : guidance.urgencyTone === 'medium'
                ? 'bg-[#FFFBEB] border-[#FDE68A]'
                : 'bg-[#EDF7F7] border-[#C6E6E6]'
            }`}
            key={selectedLevel}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 mb-2">
                  {guidance.urgencyTone === 'high' ? (
                    <ShieldAlert className="w-4 h-4 text-[#9B1C1C] shrink-0" aria-hidden="true" />
                  ) : guidance.urgencyTone === 'medium' ? (
                    <AlertCircle className="w-4 h-4 text-[#92400E] shrink-0" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#0A5C5F] shrink-0" aria-hidden="true" />
                  )}
                  <span
                    className={`text-sm font-bold ${
                      guidance.urgencyTone === 'high'
                        ? 'text-[#9B1C1C]'
                        : guidance.urgencyTone === 'medium'
                        ? 'text-[#92400E]'
                        : 'text-[#0A5C5F]'
                    }`}
                  >
                    {guidance.riskLabel}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#0B2545] mb-2">{guidance.title}</h4>
                <p className="text-sm md:text-base text-[#334155] leading-relaxed mb-3">
                  <strong>ตัวอย่าง:</strong> {guidance.examples}
                </p>
                <p className="text-sm md:text-base text-[#10243E] leading-relaxed">
                  <strong>คำแนะนำ:</strong> {guidance.action}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 lg:border-l lg:border-black/10 lg:pl-6">
                <div className="flex items-center justify-between text-sm py-2 border-b border-black/10">
                  <span className="text-[#334155]">วัคซีนป้องกันพิษสุนัขบ้า</span>
                  <span className="font-bold text-[#0B2545]">
                    {guidance.needsVaccine ? 'ต้องฉีดทันที' : 'ไม่จำเป็น'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm py-2 border-b border-black/10">
                  <span className="text-[#334155]">เซรุ่มต้านพิษ (RIG)</span>
                  <span className="font-bold text-[#0B2545]">
                    {guidance.needsRig ? 'แพทย์พิจารณาฉีดร่วมด้วย' : 'ไม่จำเป็น'}
                  </span>
                </div>
                <a
                  href="tel:1422"
                  className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B2545] text-white text-sm font-semibold hover:bg-[#133B66] transition-colors min-h-[42px]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>ปรึกษาสายด่วน 1422</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
