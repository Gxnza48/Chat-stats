export interface Message {
  sender: string;
  message: string;
  date: Date;
  hour: number;
}

export function parseWhatsAppChat(content: string): Message[] {
  const messages: Message[] = [];
  const lines = content.split('\n');

  const patterns = [
    /^(\d{1,2}\/\d{1,2}\/\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?\s*(?:AM|PM|am|pm)?)\s*[-–]\s*([^:]+?):\s*(.+)$/,
    /^\[(\d{1,2}\/\d{1,2}\/\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?\s*(?:AM|PM|am|pm)?)\]\s*([^:]+?):\s*(.+)$/,
    /^(\d{1,2}\/\d{1,2}\/\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?\s*(?:AM|PM|am|pm)?)\s*-\s*([^:]+?):\s*(.+)$/,
  ];

  let currentMessage: Message | null = null;

  for (const line of lines) {
    if (!line.trim()) continue;

    let matched = false;

    for (const pattern of patterns) {
      const match = line.match(pattern);
      if (match) {
        if (currentMessage) {
          messages.push(currentMessage);
        }

        const [, dateStr, timeStr, sender, message] = match;
        const date = parseDate(dateStr, timeStr);

        currentMessage = {
          sender: sender.trim(),
          message: message.trim(),
          date,
          hour: date.getHours(),
        };

        matched = true;
        break;
      }
    }

    if (!matched && currentMessage) {
      currentMessage.message += '\n' + line;
    }
  }

  if (currentMessage) {
    messages.push(currentMessage);
  }

  return messages;
}

function parseDate(dateStr: string, timeStr: string): Date {
  const [day, month, year] = dateStr.split('/').map(Number);
  const fullYear = year < 100 ? (year > 50 ? 1900 + year : 2000 + year) : year;

  let hours = 0;
  let minutes = 0;

  const timeMatch = timeStr.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM|am|pm)?/);
  if (timeMatch) {
    hours = parseInt(timeMatch[1]);
    minutes = parseInt(timeMatch[2]);
    const period = timeMatch[4];

    if (period) {
      const isPM = period.toUpperCase() === 'PM';
      if (isPM && hours !== 12) hours += 12;
      if (!isPM && hours === 12) hours = 0;
    }
  }

  return new Date(fullYear, month - 1, day, hours, minutes);
}
