import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
const cases = JSON.parse(readFileSync('src/demos.json', 'utf8'));
for (const repo of ['AIRDECK','Ripple','EDITH','ecointel','Blockchain-Voting-System']) {
  test(repo+' has a video and poster', () => {
    assert.equal(readFileSync('public/'+repo+'.webm').readUInt32BE(),0x1a45dfa3);
    assert.ok(statSync('public/'+repo+'.jpg').size>1000);
  });
}
test('a longer closure affects more students', () => {
  assert.deepEqual(cases.Ripple.map(row=>parseInt(row[2])),[1607,4820,9640]);
});
test('clear and obstructed paths give different guidance', () => {
  assert.match(cases.EDITH[0][2],/Slow down/);
  assert.match(cases.EDITH[2][2],/clear/);
});
