import { useMemo } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { KNOWLEDGE_INDEX, SEARCH_CATEGORIES } from '../data/rabiesData';
import { filterKnowledgeItems, type KnowledgeCategory } from '../utils/rabiesLogic';

interface SearchFilterBarProps {
  query: string;
  category: KnowledgeCategory;
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: KnowledgeCategory) => void;
  onSelectTopic: (sectionId: string) => void;
}

export function SearchFilterBar({
  query,
  category,
  onQueryChange,
  onCategoryChange,
  onSelectTopic,
}: SearchFilterBarProps) {
  const results = useMemo(
    () => filterKnowledgeItems(KNOWLEDGE_INDEX, query, category),
    [query, category]
  );

  const isFiltering = query.trim().length > 0 || category !== 'all';

  return (
    <section
      aria-label="ค้นหาและกรองข้อมูลโรคพิษสุนัขบ้า"
      className="max-w-6xl mx-auto px-4 md:px-6 -mt-2 mb-16 md:mb-20"
    >
      <div className="bg-white border border-[#DBE3EC] rounded-2xl p-5 md:p-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="w-full lg:w-[340px] shrink-0">
              <label
                htmlFor="knowledge-search"
                className="block text-sm font-semibold text-[#0B2545] mb-2"
              >
                ค้นหาข้อมูลอย่างรวดเร็ว
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#475C74] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="knowledge-search"
                  type="search"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="เช่น ล้างแผล, ค้างคาว, หน้าร้อน..."
                  className="w-full h-11 pl-10 pr-10 rounded-lg border border-[#CBD5E1] bg-[#F6F8FB] text-[#10243E] placeholder:text-[#64748B] text-base focus:bg-white focus:border-[#0D7377] transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => onQueryChange('')}
                    aria-label="ล้างคำค้นหา"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-md text-[#475C74] hover:text-[#0B2545] hover:bg-[#E2E8F0] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 min-w-0">
              <span className="text-sm font-medium text-[#475C74]">กรองตามหัวข้อ</span>
              <div
                role="group"
                aria-label="หมวดหมู่ข้อมูล"
                className="flex flex-wrap lg:flex-nowrap items-center gap-1.5"
              >
                {SEARCH_CATEGORIES.map((item) => {
                  const active = category === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onCategoryChange(item.id)}
                      className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                        active
                          ? 'bg-[#0B2545] text-white'
                          : 'bg-[#EEF2F6] text-[#334155] hover:bg-[#E2E8F0] hover:text-[#0B2545]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {isFiltering && (
          <div className="mt-6 pt-5 border-t border-[#E2E8F0] animate-soft-reveal">
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="text-sm text-[#475C74] tabular-nums">
                พบ <strong className="text-[#0B2545]">{results.length}</strong> หัวข้อที่เกี่ยวข้อง
                {query.trim() ? ` สำหรับคำค้น “${query.trim()}”` : ''}
              </p>
              <button
                type="button"
                onClick={() => {
                  onQueryChange('');
                  onCategoryChange('all');
                }}
                className="text-sm font-medium text-[#0D7377] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                ล้างตัวกรองทั้งหมด
              </button>
            </div>

            {results.length === 0 ? (
              <div className="py-8 text-center bg-[#F6F8FB] rounded-xl px-4">
                <p className="text-base font-semibold text-[#0B2545] mb-1">
                  ไม่พบหัวข้อที่ตรงกับคำค้นหา
                </p>
                <p className="text-sm text-[#475C74]">
                  ลองใช้คำสั้นลง เช่น “สบู่”, “แมว”, “เซรุ่ม”, “ตาราง” หรือกดล้างตัวกรอง
                </p>
              </div>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectTopic(item.targetSectionId)}
                      className="w-full h-full text-left p-4 rounded-xl border border-[#DBE3EC] hover:border-[#0D7377] hover:bg-[#F6FAFB] transition-colors flex flex-col justify-between gap-2 group"
                    >
                      <div>
                        <p className="text-xs font-medium text-[#0D7377] mb-1">
                          {item.categoryLabel}
                        </p>
                        <h3 className="text-base font-semibold text-[#0B2545] mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#475C74] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B2545] group-hover:text-[#0D7377] pt-1">
                        <span>ไปยังหัวข้อนี้</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
