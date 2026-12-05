// utils/scoreColors.ts

/**
 * Returns Tailwind text color class based on score value.
 */
export function getScoreTextColor(score: number): string {
  if (score >= 85) return 'text-[#FF5101]';
  if (score >= 70) return 'text-[#FF5101]';
  return 'text-[#FF6A24]';
}

/**
 * Returns Tailwind background color class based on score value.
 */
export function getScoreBgColor(score: number): string {
  if (score >= 85) return 'bg-[#FF5101]/10';
  if (score >= 70) return 'bg-[#FF5101]/10';
  return 'bg-[#FF6A24]/10';
}

/**
 * Returns hex color string based on score value.
 */
export function getScoreHexColor(score: number): string {
  if (score >= 85) return '#FF5101';
  if (score >= 70) return '#FF5101';
  return '#FF6A24';
}
