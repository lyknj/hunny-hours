import { COMPANIONS } from '../config/companions';
import { MILESTONES } from '../config/personalization';
import type { CompanionId, DialogueCategory } from '../types/game';

export function pickDialogue(
  companionId: CompanionId,
  category: DialogueCategory,
): string {
  const lines = COMPANIONS[companionId].dialogue[category];
  if (!lines || lines.length === 0) return '…';
  return lines[Math.floor(Math.random() * lines.length)]!;
}

export function milestoneMessage(completedFocusCount: number): string | null {
  const hit = MILESTONES.find((m) => m.sessions === completedFocusCount);
  return hit?.message ?? null;
}
