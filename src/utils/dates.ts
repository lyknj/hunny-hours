/** Local calendar date YYYY-MM-DD */
export function todayKey(now = Date.now()): string {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function isLateNight(now = Date.now()): boolean {
  const hour = new Date(now).getHours();
  return hour >= 22 || hour < 5;
}

export function lastNDays(n: number, now = Date.now()): string[] {
  const days: string[] = [];
  const d = new Date(now);
  d.setHours(12, 0, 0, 0);
  for (let i = n - 1; i >= 0; i--) {
    const copy = new Date(d);
    copy.setDate(d.getDate() - i);
    days.push(todayKey(copy.getTime()));
  }
  return days;
}

export function yesterdayKey(now = Date.now()): string {
  const d = new Date(now);
  d.setDate(d.getDate() - 1);
  return todayKey(d.getTime());
}
