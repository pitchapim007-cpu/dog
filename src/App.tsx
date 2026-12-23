import { useState } from 'react';
import { ArrowDown, Phone, ShieldAlert } from 'lucide-react';
import { Header } from './components/Header';
import { SearchFilterBar } from './components/SearchFilterBar';
import { SymptomsSection } from './components/SymptomsSection';
import { FirstAidSection } from './components/FirstAidSection';
import { PreventionSection } from './components/PreventionSection';
import { QuizSection } from './components/QuizSection';
import { FaqSection } from './components/FaqSection';
import { ResilientImage } from './components/ResilientImage';
import {
  ASSETS,
  KEY_FACTS,
  TRANSMISSION_MODES,
  VECTOR_ANIMALS,
} from './data/rabiesData';
import type { KnowledgeCategory } from './utils/rabiesLogic';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<KnowledgeCategory>('all');

  function handleSelectTopic(sectionId: string) {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div id="top" className="min-h-screen bg-[#F6F8FB] text-[#10243E] pb-16 md:pb-0">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="inline-flex items-start sm:items-center gap-2 text-sm font-semibold text-[#9B1C1C] mb-4">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span>
                  คำเตือนด้านสาธารณสุข · <span className="whitespace-nowrap">เมื่อแสดงอาการแล้วยังไม่มียารักษา</span>
                </span>
              </p>

              <h1 className="font-display font-bold text-[#0B2545] tracking-tight leading-[1.22] text-[clamp(2rem,3.6vw,3.1rem)] mb-5">
                <span className="block">โรคพิษสุนัขบ้า</span>
                <span className="block whitespace-nowrap">ร้ายแรงถึงชีวิต</span>
                <span className="block text-[#0D7377] whitespace-nowrap">แต่ป้องกันได้ 100%</span>
              </h1>

              <p className="text-base md:text-lg text-[#475C74] leading-relaxed mb-8 max-w-xl">
                รู้เท่าทันอาการในคนและสัตว์เลี้ยง เข้าใจการฉีดวัคซีนประจำปี และเตรียมพร้อมวิธีปฐมพยาบาลที่ถูกต้องทันทีเมื่อถูกสัตว์กัด ข่วน หรือเลียแผลเปิด
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#first-aid"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#9B1C1C] text-white text-base font-semibold hover:bg-[#7F1D1D] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <span>วิธีปฏิบัติเมื่อถูกกัด</span>
                  <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#quiz"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0B2545] text-base font-semibold hover:border-[#0B2545] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  ทำแบบทดสอบความรู้
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#DBE3EC] bg-white h-full aspect-[4/3] lg:aspect-auto">
                <ResilientImage
                  src={ASSETS.heroPetSafety}
                  alt="สัตวแพทย์ตรวจสุขภาพสุนัขที่สงบและแข็งแรงร่วมกับเจ้าของในคลินิกสัตว์ที่สะอาดปลอดภัย"
                  fallbackLabel="ดูแลสัตว์เลี้ยงให้ปลอดภัยด้วยการฉีดวัคซีนประจำปี"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* 4-column Key Fact Strip */}
          <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DBE3EC] rounded-2xl bg-white divide-y sm:divide-y-0 sm:grid-flow-row lg:divide-x divide-[#DBE3EC] overflow-hidden">
            {KEY_FACTS.map((fact) => (
              <div key={fact.label} className="p-5 md:p-6">
                <p className="font-display text-2xl md:text-3xl font-bold text-[#0B2545] tabular-nums mb-1.5">
                  {fact.value}
                </p>
                <p className="text-sm font-bold text-[#0D7377] mb-1">{fact.label}</p>
                <p className="text-sm text-[#475C74] leading-relaxed">{fact.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Search & Filter */}
        <SearchFilterBar
          query={searchQuery}
          category={searchCategory}
          onQueryChange={setSearchQuery}
          onCategoryChange={setSearchCategory}
          onSelectTopic={handleSelectTopic}
        />

        {/* Section 1: What is Rabies */}
        <section
          id="what-is"
          aria-labelledby="what-is-heading"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 pb-16 md:pb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#0D7377] mb-2">
                ส่วนที่ 1 · โรคพิษสุนัขบ้าคืออะไร
              </p>
              <h2
                id="what-is-heading"
                className="text-2xl md:text-4xl font-bold text-[#0B2545] tracking-tight mb-4"
              >
                โรคติดเชื้อไวรัสที่ทำลายระบบประสาทส่วนกลาง
              </h2>
              <p className="text-base text-[#334155] leading-relaxed mb-4">
                โรคพิษสุนัขบ้า (Rabies) หรือที่คนไทยรู้จักกันในชื่อ “โรคกลัวน้ำ” เกิดจากเชื้อไวรัสกลุ่ม ลิสซาไวรัส (<em>Lyssavirus</em>) ที่ติดต่อจากสัตว์เลี้ยงลูกด้วยนมสู่คน เชื้อจะเดินทางเข้าสู่ปลายประสาทและเคลื่อนไปที่สมอง ทำให้เกิดสมองอักเสบเฉียบพลัน
              </p>
              <p className="text-base text-[#475C74] leading-relaxed">
                ข่าวดีคือ แม้โรคนี้จะร้ายแรงถึงชีวิตหากปล่อยจนแสดงอาการ แต่สามารถป้องกันได้อย่างสมบูรณ์หากได้รับวัคซีนและล้างแผลอย่างถูกวิธีหลังสัมผัสเชื้อ
              </p>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#DBE3EC] rounded-2xl p-6 md:p-7">
              <h3 className="text-lg font-bold text-[#0B2545] mb-5">
                ช่องทางการติดต่อสู่คน
              </h3>
              <div className="divide-y divide-[#EEF2F6]">
                {TRANSMISSION_MODES.map((mode) => (
                  <div
                    key={mode.number}
                    className="py-4 first:pt-0 last:pb-0 flex gap-4 items-start"
                  >
                    <span className="font-mono text-sm font-semibold text-[#0D7377] tabular-nums pt-0.5 shrink-0">
                      {mode.number}.
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-[#0B2545] mb-1">
                        {mode.title}
                      </h4>
                      <p className="text-sm md:text-base text-[#475C74] leading-relaxed">
                        {mode.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#DBE3EC] rounded-2xl overflow-hidden">
            <div className="bg-[#F4F7FA] border-b border-[#DBE3EC] px-6 pt-6">
              <p className="text-sm font-semibold text-[#0B2545] mb-1">
                สัตว์พาหะหลักที่ควรระวัง
              </p>
              <p className="text-sm text-[#475C74] mb-4">
                สัตว์เลี้ยงลูกด้วยนมทุกชนิดสามารถเป็นพาหะนำโรคพิษสุนัขบ้าได้ โดยเฉพาะ 4 กลุ่มใกล้ตัวต่อไปนี้
              </p>
              <div className="aspect-[16/6] md:aspect-[16/5] max-w-4xl mx-auto overflow-hidden">
                <ResilientImage
                  src={ASSETS.rabiesVectors}
                  alt="ภาพประกอบสัตว์พาหะหลักของโรคพิษสุนัขบ้า ได้แก่ สุนัข แมว ค้างคาว และลิง"
                  fallbackLabel="สุนัข · แมว · ค้างคาว · สัตว์เลี้ยงลูกด้วยนม"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#DBE3EC]">
              {VECTOR_ANIMALS.map((animal) => (
                <div key={animal.name} className="p-6">
                  <p className="text-xs font-semibold text-[#0D7377] mb-1.5">
                    {animal.shareLabel}
                  </p>
                  <h3 className="text-lg font-bold text-[#0B2545] mb-2">{animal.name}</h3>
                  <p className="text-sm text-[#475C74] leading-relaxed">
                    {animal.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Symptoms */}
        <SymptomsSection />

        {/* Section 3: Emergency First Aid */}
        <FirstAidSection />

        {/* Section 4: Prevention & Vaccine Schedule */}
        <PreventionSection />

        {/* Interactive Quiz */}
        <QuizSection />

        {/* Section 5: FAQ */}
        <FaqSection />
      </main>

      {/* Footer */}
      <footer className="bg-[#0B2545] text-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-6">
              <p className="font-display text-xl font-bold mb-3">
                ศูนย์ความรู้โรคพิษสุนัขบ้า
              </p>
              <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-lg">
                ข้อมูลบนเว็บไซต์นี้จัดทำขึ้นเพื่อการให้ความรู้ด้านสาธารณสุขเบื้องต้น โดยอ้างอิงแนวทางป้องกันโรคพิษสุนัขบ้าของกรมควบคุมโรคและองค์การอนามัยโลก (WHO) ไม่สามารถใช้ทดแทนการตรวจวินิจฉัยหรือคำแนะนำของแพทย์ได้
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-white/90 mb-3">หัวข้อในหน้านี้</h3>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <a href="#what-is" className="hover:text-white transition-colors">
                    โรคพิษสุนัขบ้าคืออะไร
                  </a>
                </li>
                <li>
                  <a href="#symptoms" className="hover:text-white transition-colors">
                    อาการในคนและสัตว์
                  </a>
                </li>
                <li>
                  <a href="#first-aid" className="hover:text-white transition-colors">
                    วิธีปฐมพยาบาลฉุกเฉิน
                  </a>
                </li>
                <li>
                  <a href="#prevention" className="hover:text-white transition-colors">
                    ตารางวัคซีนและการป้องกัน
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    คำถามพบบ่อย
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-white/90 mb-3">สายด่วนฉุกเฉิน</h3>
              <div className="space-y-3 tabular-nums">
                <a
                  href="tel:1422"
                  className="flex items-center gap-2 text-base font-bold text-white hover:text-[#7CE0E5] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>1422 · กรมควบคุมโรค</span>
                </a>
                <a
                  href="tel:1669"
                  className="flex items-center gap-2 text-base font-bold text-white hover:text-[#7CE0E5] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>1669 · การแพทย์ฉุกเฉิน</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/65">
            <p>© 2026 ศูนย์ความรู้โรคพิษสุนัขบ้า — เพื่อความปลอดภัยของคนและสัตว์เลี้ยง</p>
            <p>ถูกกัด ข่วน หรือเลียแผลเปิด รีบล้างแผล 15 นาทีและพบแพทย์ทันที</p>
          </div>
        </div>
      </footer>

      {/* Mobile Emergency Bottom Banner (compact <= 48px height to stay well under 15% sticky cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#9B1C1C] text-white border-t border-white/15">
        <a
          href="tel:1422"
          className="h-12 px-4 flex items-center justify-center gap-2 text-sm font-semibold tabular-nums active:bg-[#7F1D1D] transition-colors"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>ฉุกเฉินถูกสัตว์กัด โทรสายด่วน 1422</span>
        </a>
      </div>
    </div>
  );
}
