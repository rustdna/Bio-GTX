import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidConfidence,
  isValidEntityId,
  isValidMeTrack,
  MAX_NOTE_LENGTH,
  MAX_PRACTICAL_IDS,
  MAX_UNIT_IDS,
  sanitizeIdList,
  sanitizeNoteText,
} from './src/utils/syllabusMetrics';

test('Dirty Dozen payload defenses enforce schema invariants', () => {
  // 1-2 & 7: ID poisoning (invalid chars or >128 chars)
  assert.equal(isValidEntityId('bad$id!with@invalid'), false);
  assert.equal(isValidEntityId('a'.repeat(129)), false);
  assert.equal(isValidEntityId('mc1_u1_2'), true);

  // 8: Array exhaustion / non-string items
  assert.equal(MAX_UNIT_IDS, 2000);
  const oversized = Array.from({ length: 2100 }, (_, i) => `mc1_u1_2_t${i}`);
  assert.equal(sanitizeIdList(oversized, MAX_UNIT_IDS).length, MAX_UNIT_IDS);
  const oversizedPracticals = Array.from({ length: 300 }, (_, i) => `mc1_p${i}`);
  assert.equal(sanitizeIdList(oversizedPracticals, MAX_PRACTICAL_IDS).length, MAX_PRACTICAL_IDS);
  assert.deepEqual(sanitizeIdList([123, null, 'valid_id'], MAX_UNIT_IDS), ['valid_id']);

  // 12: Note payload oversize & invalid confidence enum
  const hugeNote = sanitizeNoteText('x'.repeat(MAX_NOTE_LENGTH + 500));
  assert.equal(hugeNote.length, MAX_NOTE_LENGTH);
  assert.equal(isValidConfidence('invalid_state'), false);
  assert.equal(isValidConfidence('mastered'), true);

  // Selected ME track enum validation
  assert.equal(isValidMeTrack('arbitrary_track'), false);
  assert.equal(isValidMeTrack('me_project'), true);
});
