import { Message } from './parser';

export interface SenderStats {
  sender: string;
  count: number;
  percentage: number;
}

export interface DayStats {
  date: string;
  count: number;
}

export interface HourStats {
  hour: number;
  count: number;
}

export interface WordStats {
  word: string;
  count: number;
}

export interface EmojiStats {
  emoji: string;
  count: number;
}

export function computeMessagesBySender(messages: Message[]): SenderStats[] {
  const senderCounts = new Map<string, number>();

  messages.forEach((msg) => {
    senderCounts.set(msg.sender, (senderCounts.get(msg.sender) || 0) + 1);
  });

  const total = messages.length;
  return Array.from(senderCounts.entries())
    .map(([sender, count]) => ({
      sender,
      count,
      percentage: (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count);
}

export function computeMessagesByDay(messages: Message[]): DayStats[] {
  const dayCounts = new Map<string, number>();

  messages.forEach((msg) => {
    const dateKey = msg.date.toISOString().split('T')[0];
    dayCounts.set(dateKey, (dayCounts.get(dateKey) || 0) + 1);
  });

  return Array.from(dayCounts.entries())
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function computeMessagesByHour(messages: Message[]): HourStats[] {
  const hourCounts = new Map<number, number>();

  for (let i = 0; i < 24; i++) {
    hourCounts.set(i, 0);
  }

  messages.forEach((msg) => {
    hourCounts.set(msg.hour, (hourCounts.get(msg.hour) || 0) + 1);
  });

  return Array.from(hourCounts.entries())
    .map(([hour, count]) => ({ hour, count }))
    .sort((a, b) => a.hour - b.hour);
}

export function computeTopWords(messages: Message[], limit = 20): WordStats[] {
  const wordCounts = new Map<string, number>();
  const stopWords = new Set([
    'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'but', 'in', 'with',
    'to', 'for', 'of', 'as', 'by', 'that', 'this', 'it', 'from', 'be', 'are', 'was',
    'were', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
    'should', 'may', 'might', 'can', 'i', 'you', 'he', 'she', 'we', 'they', 'me', 'him',
    'her', 'us', 'them', 'my', 'your', 'his', 'its', 'our', 'their', 'im', 'youre',
    'hes', 'shes', 'were', 'theyre', 'ive', 'youve', 'weve', 'theyve', 'id', 'youd',
    'hed', 'shed', 'wed', 'theyd', 'ill', 'youll', 'hell', 'shell', 'well', 'theyll',
  ]);

  messages.forEach((msg) => {
    const words = msg.message
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter((word) => word.length > 2 && !stopWords.has(word));

    words.forEach((word) => {
      wordCounts.set(word, (wordCounts.get(word) || 0) + 1);
    });
  });

  return Array.from(wordCounts.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function computeTopEmojis(messages: Message[], limit = 20): EmojiStats[] {
  const emojiCounts = new Map<string, number>();
  const emojiRegex = /[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu;

  messages.forEach((msg) => {
    const emojis = msg.message.match(emojiRegex);
    if (emojis) {
      emojis.forEach((emoji) => {
        emojiCounts.set(emoji, (emojiCounts.get(emoji) || 0) + 1);
      });
    }
  });

  return Array.from(emojiCounts.entries())
    .map(([emoji, count]) => ({ emoji, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}
