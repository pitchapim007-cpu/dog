import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#what-is', label: 'คืออะไร' },
  { href: '#symptoms', label: 'อาการ' },
  { href: '#first-aid', label: 'ปฐมพยาบาล' },
  { href: '#prevention', label: 'วัคซีน' },
  { href: '#faq', label: 'คำถามพบบ่อย' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="hidden md:block bg-[#9B1C1C] text-white text-sm">
        <div className="max-w-6xl mx-auto px-6 h-10 flex items-center justify-between gap-6">
          <p className="truncate font-medium">
            เหตุฉุกเฉินถูกสัตว์กัดหรือข่วน: ล้างแผลด้วยน้ำและสบู่นาน 15 นาทีทันที แล้วรีบพบแพทย์
          </p>
          <div className="flex items-center gap-5 shrink-0 tabular-nums font-medium">
            <a
              href="tel:1422"
              className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-white/85 transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>กรมควบคุมโรค 1422</span>
            </a>
            <span aria-hidden="true" className="text-white/40">|</span>
            <a
              href="tel:1669"
              className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-white/85 transition-colors whitespace-nowrap shrink-0"
            >
              <span>แพทย์ฉุกเฉิน 1669</span>
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DBE3EC]">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg md:text-xl font-bold tracking-tight text-[#0B2545] whitespace-nowrap shrink-0 font-display"
          >
            ศูนย์ความรู้โรคพิษสุนัขบ้า
          </a>

          <nav
            aria-label="เมนูหลัก"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475C74]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#0B2545] hover:underline underline-offset-8 decoration-[#0D7377] decoration-2 transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#first-aid"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0B2545] rounded-lg hover:bg-[#133B66] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              วิธีเมื่อถูกกัด
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DBE3EC] text-[#0B2545] hover:bg-[#EEF2F6] transition-colors shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="เมนูหลักบนมือถือ"
            className="md:hidden border-t border-[#DBE3EC] bg-white px-4 py-3 animate-soft-reveal"
          >
            <div className="flex flex-col divide-y divide-[#EEF2F6]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-base font-medium text-[#10243E] hover:text-[#0D7377] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#quiz"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-base font-medium text-[#0D7377]"
              >
                แบบทดสอบความรู้
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
