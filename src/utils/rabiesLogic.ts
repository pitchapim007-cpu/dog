export type KnowledgeCategory =
  | 'all'
  | 'basics'
  | 'symptoms'
  | 'first-aid'
  | 'vaccine'
  | 'faq';

export interface KnowledgeItem {
  id: string;
  title: string;
  summary: string;
  category: Exclude<KnowledgeCategory, 'all'>;
  categoryLabel: string;
  targetSectionId: string;
  keywords: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  tier: 'excellent' | 'good' | 'review';
  headline: string;
  advice: string;
}

export type ExposureLevel = 1 | 2 | 3;

export interface ExposureGuidance {
  level: ExposureLevel;
  riskLabel: string;
  title: string;
  examples: string;
  action: string;
  needsVaccine: boolean;
  needsRig: boolean;
  urgencyTone: 'low' | 'medium' | 'high';
}

export function normalizeThaiSearch(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function filterKnowledgeItems(
  items: KnowledgeItem[],
  query: string,
  category: KnowledgeCategory
): KnowledgeItem[] {
  const normalized = normalizeThaiSearch(query);
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const haystack = [
      item.title,
      item.summary,
      item.categoryLabel,
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();
    const terms = normalized.split(' ');
    return terms.every((term) => haystack.includes(term));
  });
}

export function calculateQuizResult(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>
): QuizResult {
  const total = questions.length;
  if (total === 0) {
    return {
      score: 0,
      total: 0,
      percentage: 0,
      tier: 'review',
      headline: 'ยังไม่มีข้อสอบในระบบ',
      advice: 'กรุณาลองใหม่อีกครั้ง',
    };
  }

  let score = 0;
  for (const question of questions) {
    if (selectedAnswers[question.id] === question.correctIndex) {
      score += 1;
    }
  }

  const percentage = Math.round((score / total) * 100);

  if (percentage >= 80) {
    return {
      score,
      total,
      percentage,
      tier: 'excellent',
      headline: 'ความรู้แน่นปึ้ก พร้อมป้องกันตนเองและคนใกล้ชิด',
      advice:
        'คุณเข้าใจหัวใจสำคัญของโรคพิษสุนัขบ้าเป็นอย่างดี อย่าลืมช่วยแบ่งปันข้อมูลที่ถูกต้อง โดยเฉพาะเรื่องการล้างแผล 15 นาทีและการฉีดวัคซีนสัตว์เลี้ยงประจำปี',
    };
  }

  if (percentage >= 60) {
    return {
      score,
      total,
      percentage,
      tier: 'good',
      headline: 'เข้าใจพื้นฐานได้ดี แนะนำทบทวนบางประเด็นสำคัญ',
      advice:
        'คุณรู้หลักการหลักแล้ว ลองอ่านคำอธิบายข้อที่ยังตอบคลาดเคลื่อนเพิ่มเติม เพื่อให้รับมือกับเหตุฉุกเฉินได้อย่างมั่นใจเต็มร้อย',
    };
  }

  return {
    score,
    total,
    percentage,
    tier: 'review',
    headline: 'ควรทบทวนวิธีปฏิบัติฉุกเฉินและข้อเท็จจริงสำคัญ',
    advice:
      'โรคพิษสุนัขบ้าป้องกันได้ 100% หากล้างแผลถูกวิธีและพบแพทย์ทันเวลา แนะนำให้อ่านส่วนปฐมพยาบาลและคำถามพบบ่อยด้านล่างเพิ่มเติม',
  };
}

export const EXPOSURE_GUIDANCE_MAP: Record<ExposureLevel, ExposureGuidance> = {
  1: {
    level: 1,
    riskLabel: 'ความเสี่ยงต่ำ · ระดับ 1',
    title: 'สัมผัสหรือถูกเลียบริเวณผิวหนังปกติที่ไม่มีแผล',
    examples: 'ลูบคลำตัวสัตว์ ป้อนอาหาร หรือถูกเลียบนผิวหนังที่สมบูรณ์ ไม่มีรอยถลอกหรือบาดแผล',
    action: 'ล้างบริเวณที่สัมผัสด้วยน้ำสะอาดและสบู่ให้ทั่ว ไม่จำเป็นต้องฉีดวัคซีนหากแน่ใจว่าไม่มีแผลเลย',
    needsVaccine: false,
    needsRig: false,
    urgencyTone: 'low',
  },
  2: {
    level: 2,
    riskLabel: 'ความเสี่ยงปานกลาง · ระดับ 2',
    title: 'ถูกงับเป็นรอยช้ำ ข่วน หรือถลอกที่ไม่มีเลือดออก',
    examples: 'ผิวหนังมีรอยถลอก ขีดข่วนตื้น ๆ หรือรอยเขี้ยวกดลงบนผิวโดยไม่มีเลือดซึมออกมา',
    action: 'ล้างแผลด้วยน้ำและสบู่อย่างน้อย 15 นาที ใส่ยาฆ่าเชื้อ และรีบพบแพทย์เพื่อเริ่มฉีดวัคซีนทันที',
    needsVaccine: true,
    needsRig: false,
    urgencyTone: 'medium',
  },
  3: {
    level: 3,
    riskLabel: 'ความเสี่ยงสูง · ระดับ 3 (ฉุกเฉิน)',
    title: 'ถูกกัด ข่วนจนมีเลือดออก หรือถูกเลียที่แผลเปิด/เยื่อบุ',
    examples: 'แผลฉีกขาด แผลเจาะลึกมีเลือดออก ถูกเลียที่ตา ปาก จมูก แผลเปิด หรือสัมผัสค้างคาวโดยตรง',
    action: 'ล้างแผลด้วยน้ำและสบู่นาน 15 นาทีทันที ใส่ยาฆ่าเชื้อ และไปโรงพยาบาลด่วนเพื่อฉีดทั้งวัคซีนและเซรุ่ม (RIG)',
    needsVaccine: true,
    needsRig: true,
    urgencyTone: 'high',
  },
};

export function evaluateExposureCategory(level: ExposureLevel): ExposureGuidance {
  return EXPOSURE_GUIDANCE_MAP[level];
}
