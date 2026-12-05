import { COMPANIONS } from '../config/companions';
import { MILESTONES } from '../config/personalization';
import type { CompanionId, DialogueCategory } from '../types/game';

/** Last line each companion said, so cheers do not repeat back to back. */
const lastSpoken = new Map<CompanionId, string>();

export function resetDialogueMemory(): void {
  lastSpoken.clear();
}

export function pickDialogue(
  companionId: CompanionId,
  category: DialogueCategory,
  random: () => number = Math.random,
): string {
  const lines = COMPANIONS[companionId].dialogue[category];
  if (!lines || lines.length === 0) return '…';
  const previous = lastSpoken.get(companionId);
  const pool =
    previous && lines.length > 1
      ? lines.filter((line) => line !== previous)
      : lines;
  const choices = pool.length > 0 ? pool : lines;
  const choice = choices[Math.floor(random() * choices.length)]!;
  lastSpoken.set(companionId, choice);
  return choice;
}

export function milestoneMessage(completedFocusCount: number): string | null {
  const hit = MILESTONES.find((m) => m.sessions === completedFocusCount);
  return hit?.message ?? null;
}
