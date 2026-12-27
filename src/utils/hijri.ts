import type { HijriOffset } from '@/types';

const URDU_HIJRI_MONTHS = [
  'محرم',
  'صفر',
  'ربیع الاول',
  'ربیع الثانی',
  'جمادی الاول',
  'جمادی الثانی',
  'رجب',
  'شعبان',
  'رمضان',
  'شوال',
  'ذوالقعدہ',
  'ذوالحجہ',
] as const;

/**
 * Formats a Gregorian Date for display on the Home Dashboard.
 */
export function formatGregorianDate(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return date.toDateString();
  }
}

/**
 * Formats the Hijri date in Urdu script with a local moon-sighting offset (-1 / 0 / +1 day).
 * Falls back gracefully to a safe tabular calculation if the device JS runtime lacks
 * the `islamic-umalqura` Intl calendar.
 */
export function formatHijriDateUrdu(
  baseDate: Date = new Date(),
  offsetDays: HijriOffset = 0
): string {
  const adjusted = new Date(baseDate.getTime());
  adjusted.setDate(adjusted.getDate() + offsetDays);

  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    }).formatToParts(adjusted);

    const day = Number(parts.find((p) => p.type === 'day')?.value);
    const monthIndex = Number(parts.find((p) => p.type === 'month')?.value) - 1;
    const year = Number(parts.find((p) => p.type === 'year')?.value);

    if (
      Number.isFinite(day) &&
      Number.isFinite(year) &&
      monthIndex >= 0 &&
      monthIndex < URDU_HIJRI_MONTHS.length
    ) {
      return `${day} ${URDU_HIJRI_MONTHS[monthIndex]} ${year}ھ`;
    }
  } catch {
    // Runtime does not support islamic-umalqura; fall through to Kuwaiti algorithm.
  }

  return computeApproximateHijriUrdu(adjusted);
}

function computeApproximateHijriUrdu(date: Date): string {
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();

  let m = month + 1;
  let y = year;
  if (m < 3) {
    y -= 1;
    m += 12;
  }

  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    b -
    1524.5;

  const daysSinceEpoch = Math.floor(jd - 1948439.5);
  const hijriYear = Math.floor((30 * daysSinceEpoch + 10646) / 10631);
  const startOfYear =
    Math.floor((11 * hijriYear + 3) / 30) +
    354 * hijriYear +
    30 * 1 -
    Math.floor((1 + 1) / 2) +
    1 -
    1;
  const dayOfYear = Math.max(0, daysSinceEpoch - (startOfYear - 354));
  const hijriMonthIndex = Math.min(11, Math.max(0, Math.floor(dayOfYear / 29.5)));
  const hijriDay = Math.max(1, Math.min(30, Math.round(dayOfYear - hijriMonthIndex * 29.5) + 1));

  return `${hijriDay} ${URDU_HIJRI_MONTHS[hijriMonthIndex]} ${hijriYear}ھ`;
}
