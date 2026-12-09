const VIETNAM_DATE_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const VIETNAM_DISPLAY_DATE_FORMATTER = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

const VIETNAM_TIME_FORMATTER = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

export function getVietnamDateISO(date: Date = new Date()): string {
  const parts = VIETNAM_DATE_FORMATTER.formatToParts(date);
  const year = parts.find((part) => part.type === 'year')?.value;
  const month = parts.find((part) => part.type === 'month')?.value;
  const day = parts.find((part) => part.type === 'day')?.value;

  if (!year || !month || !day) {
    throw new Error('Không thể xác định ngày theo múi giờ Việt Nam.');
  }

  return `${year}-${month}-${day}`;
}

export function getVietnamYear(date: Date = new Date()): number {
  return Number(getVietnamDateISO(date).slice(0, 4));
}

export function formatVietnamDate(date: Date | string | number): string {
  if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [year, month, day] = date.split('-').map(Number);
    const parsedDate = new Date(Date.UTC(year, month - 1, day));
    if (
      parsedDate.getUTCFullYear() === year &&
      parsedDate.getUTCMonth() === month - 1 &&
      parsedDate.getUTCDate() === day
    ) {
      return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
    }
    return '';
  }

  const parsedDate = date instanceof Date ? date : new Date(date);
  return Number.isNaN(parsedDate.getTime()) ? '' : VIETNAM_DISPLAY_DATE_FORMATTER.format(parsedDate);
}

export function formatVietnamDateTime(date: Date | string | number = new Date()): string {
  const parsedDate = date instanceof Date ? date : new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? ''
    : `${VIETNAM_DISPLAY_DATE_FORMATTER.format(parsedDate)} ${VIETNAM_TIME_FORMATTER.format(parsedDate)}`;
}
