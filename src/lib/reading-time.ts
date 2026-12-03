
const WORDS_PER_MINUTE = 200;

export function calculateReadingTime(content: string): number {
  const plainText = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[#*_`~[\]()]/g, ' ')
    .trim();

  const words = plainText.match(/\S+/g)?.length ?? 0;

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export function getReadingTimeLabel(minutes: number): string {
  return `${minutes} min de lectura`;
}