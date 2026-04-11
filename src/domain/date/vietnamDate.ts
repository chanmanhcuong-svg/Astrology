const VIETNAM_TIMEZONE = 'Asia/Ho_Chi_Minh';

export function formatVietnamDate(date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: VIETNAM_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}
