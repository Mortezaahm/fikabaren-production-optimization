const LOCALE = "sv-SE";
const TIME_ZONE = "Europe/Stockholm";

const INVALID_DATE = "Invalid date";

// Formatters
const priceFormatter = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: false,
});

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  timeZone: TIME_ZONE,
  day: "numeric",
  month: "long",
  year: "numeric",
});

const weekdayFormatter = new Intl.DateTimeFormat(LOCALE, {
  timeZone: TIME_ZONE,
  weekday: "long",
});

// Use sun and sat
const stockholmClockFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  weekday: "short",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

const relativeTimeFormatter = new Intl.RelativeTimeFormat(LOCALE, {
  numeric: "auto",
});

// Helpers
const toValidDate = (value) => {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const date =
    value instanceof Date ? new Date(value.getTime()) : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
};

const capitalizeFirst = (text) =>
  text ? text.charAt(0).toLocaleUpperCase(LOCALE) + text.slice(1) : text;

// Public API
export const formatPrice = (value) => `${priceFormatter.format(value)} kr`;

export const formatDate = (iso) => {
  const date = toValidDate(iso);

  return date ? dateFormatter.format(date) : INVALID_DATE;
};

export const fromNow = (iso) => {
  const date = toValidDate(iso);

  if (!date) return INVALID_DATE;

  const MINUTE = 60;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;

  const differenceInSeconds = (date.getTime() - Date.now()) / 1000;
  const absoluteSeconds = Math.abs(differenceInSeconds);
  const direction = differenceInSeconds < 0 ? -1 : 1;

  if (absoluteSeconds < 45) {
    return direction < 0 ? "för några sekunder sedan" : "om några sekunder";
  }

  if (absoluteSeconds < 90) {
    return relativeTimeFormatter.format(direction, "minute");
  }

  if (absoluteSeconds < 45 * MINUTE) {
    return relativeTimeFormatter.format(
      Math.round(differenceInSeconds / MINUTE),
      "minute",
    );
  }

  if (absoluteSeconds < 90 * MINUTE) {
    return relativeTimeFormatter.format(direction, "hour");
  }

  if (absoluteSeconds < 22 * HOUR) {
    return relativeTimeFormatter.format(
      Math.round(differenceInSeconds / HOUR),
      "hour",
    );
  }

  if (absoluteSeconds < 36 * HOUR) {
    return relativeTimeFormatter.format(direction, "day");
  }

  if (absoluteSeconds < 26 * DAY) {
    return relativeTimeFormatter.format(
      Math.round(differenceInSeconds / DAY),
      "day",
    );
  }

  if (absoluteSeconds < 45 * DAY) {
    return relativeTimeFormatter.format(direction, "month");
  }

  if (absoluteSeconds < 320 * DAY) {
    return relativeTimeFormatter.format(
      Math.round(differenceInSeconds / (30 * DAY)),
      "month",
    );
  }

  if (absoluteSeconds < 548 * DAY) {
    return relativeTimeFormatter.format(direction, "year");
  }

  return relativeTimeFormatter.format(
    Math.round(differenceInSeconds / (365 * DAY)),
    "year",
  );
};

export const today = () => capitalizeFirst(weekdayFormatter.format(new Date()));

const OPENING_HOURS = {
  weekday: { open: 7 * 60, close: 19 * 60 },
  weekend: { open: 9 * 60, close: 17 * 60 },
};

export const isOpenNow = (now = new Date()) => {
  const parts = stockholmClockFormatter.formatToParts(now);
  const get = (type) => parts.find((part) => part.type === type)?.value;

  const isWeekend = get("weekday") === "Sat" || get("weekday") === "Sun";
  const minutesSinceMidnight = Number(get("hour")) * 60 + Number(get("minute"));

  const { open, close } = isWeekend
    ? OPENING_HOURS.weekend
    : OPENING_HOURS.weekday;

  return minutesSinceMidnight >= open && minutesSinceMidnight < close;
};
