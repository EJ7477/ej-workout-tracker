import { DEFAULT_PROG } from '../data/defaultProgression';

export function calcSuggestedNext(exName, prevSets, progRules) {
  if (!prevSets || !prevSets.length) return null;
  const prog = progRules || DEFAULT_PROG;
  const rule = prog[exName] || prog['default'];
  const lastW = Math.max(...prevSets.map(s => s.w || 0));
  if (!lastW) return null;

  if (rule.mode === 'weight') {
    return lastW + (rule.increment || 5);
  } else {
    const maxR = Math.max(...prevSets.map(s => s.r || 0));
    return maxR >= (rule.repCeiling || 15) ? lastW + (rule.weightJump || 5) : lastW;
  }
}
