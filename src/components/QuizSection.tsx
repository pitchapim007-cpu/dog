import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/rabiesData';
import { calculateQuizResult } from '../utils/rabiesLogic';

export function QuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenOption = answers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;
  const isCorrectCurrent = hasAnsweredCurrent && chosenOption === currentQuestion.correctIndex;
  const result = calculateQuizResult(QUIZ_QUESTIONS, answers);
  const progressPercent = ((currentIndex + (hasAnsweredCurrent ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  function handleSelectOption(optionIndex: number) {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  }

  function handleNext() {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  }

  function handleRestart() {
    setAnswers({});
    setCurrentIndex(0);
    setCompleted(false);
  }

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="scroll-mt-20 py-16 md:py-24"
    >
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-[#0D7377] mb-2">
            แบบทดสอบความรู้ · 5 ข้อ
          </p>
          <h2
            id="quiz-heading"
            className="text-2xl md:text-4xl font-bold text-[#0B2545] tracking-tight"
          >
            คุณเข้าใจโรคพิษสุนัขบ้าถูกต้องแค่ไหน?
          </h2>
          <p className="mt-3 text-base text-[#475C74] max-w-2xl mx-auto">
            ลองตอบคำถามสั้น ๆ เพื่อเช็กความพร้อมในการรับมือเหตุฉุกเฉินและคลายความเข้าใจผิดที่พบบ่อย พร้อมเฉลยทันทีทุกข้อ
          </p>
        </div>

        <div className="bg-white border border-[#DBE3EC] rounded-2xl p-6 md:p-8">
          {completed ? (
            <div data-testid="quiz-summary" className="text-center py-4 animate-soft-reveal">
              <p className="text-sm font-semibold text-[#0D7377] mb-2">สรุปผลแบบทดสอบ</p>
              <p className="font-display text-5xl md:text-6xl font-bold text-[#0B2545] tabular-nums mb-2">
                {result.score} / {result.total}
              </p>
              <p className="text-sm text-[#475C74] tabular-nums mb-5">
                คะแนนความเข้าใจ {result.percentage}%
              </p>
              <h3 className="text-xl md:text-2xl font-bold text-[#0B2545] mb-3">
                {result.headline}
              </h3>
              <p className="text-base text-[#475C74] leading-relaxed max-w-xl mx-auto mb-8">
                {result.advice}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0B2545] text-white text-sm font-semibold hover:bg-[#133B66] transition-colors min-h-[44px]"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>ทำแบบทดสอบอีกครั้ง</span>
                </button>
                <a
                  href="#faq"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#DBE3EC] text-[#0B2545] text-sm font-semibold hover:bg-[#F6F8FB] transition-colors min-h-[44px]"
                >
                  อ่านคำถามพบบ่อยเพิ่มเติม
                </a>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-sm text-[#475C74] mb-3 tabular-nums">
                <span>
                  ข้อที่ <strong className="text-[#0B2545]">{currentIndex + 1}</strong> จาก {QUIZ_QUESTIONS.length}
                </span>
                <span>
                  ตอบถูกแล้ว <strong className="text-[#0D7377]">{result.score}</strong> ข้อ
                </span>
              </div>

              <div
                aria-hidden="true"
                className="w-full h-2 bg-[#EEF2F6] rounded-full overflow-hidden mb-7"
              >
                <div
                  className="h-full bg-[#0D7377] transition-transform duration-300 origin-left"
                  style={{ transform: `scaleX(${Math.max(0.05, progressPercent / 100)})` }}
                />
              </div>

              <h3 className="text-lg md:text-2xl font-bold text-[#0B2545] leading-snug mb-6">
                {currentQuestion.question}
              </h3>

              <div className="space-y-3" role="group" aria-label="ตัวเลือกคำตอบ">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = chosenOption === idx;
                  const isCorrectOption = idx === currentQuestion.correctIndex;

                  let buttonStyle =
                    'border-[#DBE3EC] bg-[#F6F8FB] text-[#10243E] hover:border-[#0D7377] hover:bg-white';

                  if (hasAnsweredCurrent) {
                    if (isCorrectOption) {
                      buttonStyle = 'border-[#0D7377] bg-[#EDF7F7] text-[#0A5C5F]';
                    } else if (isSelected && !isCorrectOption) {
                      buttonStyle = 'border-[#C81E1E] bg-[#FEF2F2] text-[#9B1C1C]';
                    } else {
                      buttonStyle = 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      disabled={hasAnsweredCurrent}
                      className={`w-full text-left p-4 md:p-5 rounded-xl border transition-colors flex items-start justify-between gap-4 min-h-[56px] ${buttonStyle} ${
                        hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span className="text-base font-medium leading-relaxed">{option}</span>
                      {hasAnsweredCurrent && isCorrectOption && (
                        <CheckCircle2 className="w-5 h-5 text-[#0D7377] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                        <XCircle className="w-5 h-5 text-[#C81E1E] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredCurrent && (
                <div
                  data-testid="quiz-feedback"
                  className={`mt-6 p-5 rounded-xl border animate-soft-reveal ${
                    isCorrectCurrent
                      ? 'bg-[#EDF7F7] border-[#C6E6E6]'
                      : 'bg-[#FEF2F2] border-[#FECACA]'
                  }`}
                >
                  <p
                    className={`text-sm font-bold mb-1.5 ${
                      isCorrectCurrent ? 'text-[#0A5C5F]' : 'text-[#9B1C1C]'
                    }`}
                  >
                    {isCorrectCurrent ? 'คำตอบถูกต้อง' : 'ยังไม่ถูกต้อง — ข้อเท็จจริงที่ควรรู้'}
                  </p>
                  <p className="text-sm md:text-base text-[#10243E] leading-relaxed mb-4">
                    {currentQuestion.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B2545] text-white text-sm font-semibold hover:bg-[#133B66] transition-colors min-h-[42px]"
                  >
                    <span>
                      {currentIndex + 1 < QUIZ_QUESTIONS.length
                        ? 'ข้อถัดไป'
                        : 'ดูผลคะแนน'}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
