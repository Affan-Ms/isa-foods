export interface StallStatus {
  isOpen: boolean;
  label: string;
  countdownText: string;
  days: number;
  hours: number;
  minutes: number;
}

/**
 * Calculates live Sunday 4:00 PM – 9:00 PM IST (UTC+5:30) stall status.
 * Uses pure UTC offset math so it works accurately in every visitor timezone.
 */
export function getSundayStallStatus(now: Date = new Date()): StallStatus {
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  const istNow = new Date(now.getTime() + IST_OFFSET_MS);

  const dayOfWeek = istNow.getUTCDay(); // 0 = Sunday
  const hour = istNow.getUTCHours();
  const minute = istNow.getUTCMinutes();
  const second = istNow.getUTCSeconds();

  const currentSecondsInDay = hour * 3600 + minute * 60 + second;
  const openStartSeconds = 16 * 3600; // 4:00 PM
  const openEndSeconds = 21 * 3600; // 9:00 PM

  if (dayOfWeek === 0 && currentSecondsInDay >= openStartSeconds && currentSecondsInDay < openEndSeconds) {
    const remaining = openEndSeconds - currentSecondsInDay;
    const remHours = Math.floor(remaining / 3600);
    const remMins = Math.floor((remaining % 3600) / 60);
    return {
      isOpen: true,
      label: "Stall Open Now",
      countdownText: `Open until 9:00 PM IST (${remHours}h ${remMins}m left)`,
      days: 0,
      hours: remHours,
      minutes: remMins,
    };
  }

  let daysUntilSunday = (7 - dayOfWeek) % 7;
  if (dayOfWeek === 0 && currentSecondsInDay >= openEndSeconds) {
    daysUntilSunday = 7;
  }

  let secondsUntilOpen = daysUntilSunday * 86400 + (openStartSeconds - currentSecondsInDay);
  if (secondsUntilOpen < 0) {
    secondsUntilOpen += 7 * 86400;
  }

  const days = Math.floor(secondsUntilOpen / 86400);
  const hours = Math.floor((secondsUntilOpen % 86400) / 3600);
  const minutes = Math.floor((secondsUntilOpen % 3600) / 60);

  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  parts.push(`${hours}h`);
  parts.push(`${minutes}m`);

  return {
    isOpen: false,
    label: "Next Sunday Stall",
    countdownText: `Opens in ${parts.join(" ")}`,
    days,
    hours,
    minutes,
  };
}
