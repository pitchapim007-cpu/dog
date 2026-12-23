import { useState } from 'react';
import { CalendarCheck2, ShieldCheck } from 'lucide-react';
import { ASSETS, PET_VACCINE_GUIDE, VACCINE_SCHEDULES } from '../data/rabiesData';
import { ResilientImage } from './ResilientImage';

type ScheduleKey = keyof typeof VACCINE_SCHEDULES;
const SCHEDULE_KEYS: ScheduleKey[] = ['im', 'id', 'prep'];

export function PreventionSection() {
  const [scheduleKey, setScheduleKey] = useState<ScheduleKey>('im');
  const activeSchedule = VACCINE_SCHEDULES[scheduleKey];

  return (
    <section
      id="prevention"
      aria-labelledby="prevention-heading"
      className="scroll-mt-20 py-16 md:py-24 bg-white border-y border-[#DBE3EC]"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#0D7377] mb-2">
            ส่วนที่ 4 · การป้องกันและการฉีดวัคซีน
          </p>
          <h2
            id="prevention-heading"
            className="text-2xl md:text-4xl font-bold text-[#0B2545] tracking-tight"
          >
            ตารางวัคซีนสำหรับคน และการดูแลสัตว์เลี้ยงประจำปี
          </h2>
          <p className="mt-3 text-base text-[#475C74] leading-relaxed">
            การป้องกันที่ดีที่สุดคือการฉีดวัคซีนให้สัตว์เลี้ยงสม่ำเสมอควบคู่กับการเข้ารับวัคซีนตามนัดทันทีเมื่อมีความเสี่ยงสัมผัสเชื้อ
          </p>
        </div>

        <div className="mb-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2.5 text-[#0B2545]">
              <CalendarCheck2 className="w-5 h-5 text-[#0D7377] shrink-0" aria-hidden="true" />
              <h3 className="text-xl font-bold">ตารางการฉีดวัคซีนสำหรับคน</h3>
            </div>

            <div
              role="tablist"
              aria-label="เลือกรูปแบบการฉีดวัคซีนสำหรับคน"
              className="flex flex-wrap gap-1.5 p-1 bg-[#EEF2F6] rounded-xl self-start md:self-auto"
            >
              {SCHEDULE_KEYS.map((key) => {
                const active = scheduleKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScheduleKey(key)}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                      active
                        ? 'bg-[#0B2545] text-white'
                        : 'text-[#334155] hover:text-[#0B2545]'
                    }`}
                  >
                    {VACCINE_SCHEDULES[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={scheduleKey}
            className="border border-[#DBE3EC] rounded-2xl overflow-hidden animate-soft-reveal"
          >
            <div className="bg-[#F6F8FB] px-5 md:px-6 py-4 border-b border-[#DBE3EC]">
              <p className="text-sm md:text-base font-medium text-[#10243E]">
                {activeSchedule.summary}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-[#DBE3EC] text-sm font-semibold text-[#475C74] bg-white">
                    <th className="py-3.5 px-5 md:px-6">ครั้งที่ / เข็มที่</th>
                    <th className="py-3.5 px-5 md:px-6">กำหนดนัด</th>
                    <th className="py-3.5 px-5 md:px-6">ตำแหน่งการฉีด</th>
                    <th className="py-3.5 px-5 md:px-6">รายละเอียด</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2F6] text-sm md:text-base">
                  {activeSchedule.rows.map((row) => (
                    <tr key={row.dose} className="hover:bg-[#F6FAFB] transition-colors">
                      <td className="py-4 px-5 md:px-6 font-semibold text-[#0B2545] whitespace-nowrap">
                        {row.dose}
                      </td>
                      <td className="py-4 px-5 md:px-6 font-mono font-semibold text-[#0D7377] tabular-nums whitespace-nowrap">
                        {row.day}
                      </td>
                      <td className="py-4 px-5 md:px-6 text-[#10243E]">{row.site}</td>
                      <td className="py-4 px-5 md:px-6 text-[#475C74]">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[#EDF7F7] px-5 md:px-6 py-4 border-t border-[#C6E6E6] text-sm text-[#10243E] leading-relaxed">
              <strong>หมายเหตุ:</strong> {activeSchedule.note}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#DBE3EC] bg-[#F6F8FB]">
            <ResilientImage
              src={ASSETS.petVaccination}
              alt="สัตวแพทย์ดูแลสุนัขและแมวสุขภาพดีพร้อมขวดวัคซีนป้องกันพิษสุนัขบ้า"
              fallbackLabel="ฉีดวัคซีนให้สุนัขและแมวประจำปีละ 1 ครั้ง"
              className="w-full h-full object-cover min-h-[260px]"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#0D7377] font-semibold text-sm mb-2">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>ความรับผิดชอบของผู้เลี้ยงสัตว์</span>
              </div>
              <h3 className="text-2xl font-bold text-[#0B2545] mb-3">
                ฉีดวัคซีนสัตว์เลี้ยงประจำปี ตัดวงจรโรคจากต้นทาง
              </h3>
              <p className="text-base text-[#475C74] leading-relaxed mb-6">
                สุนัขและแมวทุกตัว แม้เลี้ยงระบบปิดในบ้าน ควรได้รับการฉีดวัคซีนป้องกันโรคพิษสุนัขบ้าทุกปี เพราะอาจมีโอกาสหลุดออกนอกบ้านหรือสัมผัสสัตว์พาหะอย่างค้างคาวและหนูได้
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PET_VACCINE_GUIDE.map((item) => (
                <div
                  key={item.step}
                  className="p-5 rounded-xl bg-[#F6F8FB] border border-[#DBE3EC]"
                >
                  <p className="text-sm font-semibold text-[#0D7377] mb-1">{item.step}</p>
                  <p className="text-base font-bold text-[#0B2545] mb-2 tabular-nums">
                    {item.timing}
                  </p>
                  <p className="text-sm text-[#475C74] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
