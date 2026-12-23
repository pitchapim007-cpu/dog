import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateQuizResult,
  evaluateExposureCategory,
  filterKnowledgeItems,
} from './rabiesLogic';
import { KNOWLEDGE_INDEX, QUIZ_QUESTIONS } from '../data/rabiesData';

test('filterKnowledgeItems matches Thai keyword across title and keywords', () => {
  const summerHits = filterKnowledgeItems(KNOWLEDGE_INDEX, 'หน้าร้อน', 'all');
  assert.ok(summerHits.length >= 1);
  assert.ok(summerHits.some((item) => item.id === 'k-faq-summer'));

  const batHits = filterKnowledgeItems(KNOWLEDGE_INDEX, 'ค้างคาว', 'basics');
  assert.equal(batHits.length, 1);
  assert.equal(batHits[0].id, 'k-vectors');
});

test('filterKnowledgeItems returns empty array for non-matching query', () => {
  const emptyHits = filterKnowledgeItems(KNOWLEDGE_INDEX, 'ไม่มีคำนี้อยู่แน่นอนxyz', 'all');
  assert.equal(emptyHits.length, 0);
});

test('filterKnowledgeItems filters by category when query is empty', () => {
  const vaccineItems = filterKnowledgeItems(KNOWLEDGE_INDEX, '', 'vaccine');
  assert.ok(vaccineItems.length >= 2);
  assert.ok(vaccineItems.every((item) => item.category === 'vaccine'));
});

test('calculateQuizResult computes exact score and tiers correctly', () => {
  const allCorrect: Record<string, number> = {};
  for (const q of QUIZ_QUESTIONS) {
    allCorrect[q.id] = q.correctIndex;
  }
  const perfect = calculateQuizResult(QUIZ_QUESTIONS, allCorrect);
  assert.equal(perfect.score, QUIZ_QUESTIONS.length);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.tier, 'excellent');

  const partial = calculateQuizResult(QUIZ_QUESTIONS, {
    q1: QUIZ_QUESTIONS[0].correctIndex,
    q2: QUIZ_QUESTIONS[1].correctIndex,
    q3: QUIZ_QUESTIONS[2].correctIndex,
  });
  assert.equal(partial.score, 3);
  assert.equal(partial.percentage, 60);
  assert.equal(partial.tier, 'good');

  const low = calculateQuizResult(QUIZ_QUESTIONS, {
    q1: QUIZ_QUESTIONS[0].correctIndex,
  });
  assert.equal(low.score, 1);
  assert.equal(low.tier, 'review');
});

test('evaluateExposureCategory maps WHO levels 1-3 properly', () => {
  const level1 = evaluateExposureCategory(1);
  assert.equal(level1.needsVaccine, false);
  assert.equal(level1.needsRig, false);

  const level2 = evaluateExposureCategory(2);
  assert.equal(level2.needsVaccine, true);
  assert.equal(level2.needsRig, false);

  const level3 = evaluateExposureCategory(3);
  assert.equal(level3.needsVaccine, true);
  assert.equal(level3.needsRig, true);
});
