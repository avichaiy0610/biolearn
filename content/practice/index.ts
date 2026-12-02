import type { PracticeItem, PracticeSet } from "./types";
import { technionMolecularPractice } from "./technion-molecular";
import { technionCellPractice } from "./technion-cell";

// Practice in the real assessment format — pilot (2026-12-02): 134082 and 134128.
export const PRACTICE_SETS: PracticeSet[] = [technionMolecularPractice, technionCellPractice];

export const practiceForCourse = (courseSlug: string): PracticeSet | undefined =>
  PRACTICE_SETS.find((p) => p.courseSlug === courseSlug);

export const practiceItem = (courseSlug: string, itemId: string): PracticeItem | undefined =>
  practiceForCourse(courseSlug)?.items.find((i) => i.id === itemId);

export const totalPoints = (item: PracticeItem): number => item.parts.reduce((s, p) => s + p.points, 0);

export type { PracticeItem, PracticeSet } from "./types";
