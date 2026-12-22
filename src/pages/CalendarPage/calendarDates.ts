export const createLocalDateTime = (date: string, time: string) => {
  if (!date) {
    return "";
  }

  const resolvedTime = time || "00:00";

  return new Date(`${date}T${resolvedTime}:00`).toISOString();
};

export const getLocalDateValue = (date: Date) => {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const getLocalTimeValue = (date: Date) => {
  const hours = String(date.getHours()).padStart(2, "0");

  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
};

export const startOfMonth = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

export const startOfCalendarGrid = (date: Date) => {
  const firstDay = startOfMonth(date);

  const day = firstDay.getDay();

  const daysSinceMonday = day === 0 ? 6 : day - 1;

  const result = new Date(firstDay);

  result.setDate(firstDay.getDate() - daysSinceMonday);

  result.setHours(0, 0, 0, 0);

  return result;
};

export const endOfCalendarGrid = (date: Date) => {
  const gridStart = startOfCalendarGrid(date);

  const result = new Date(gridStart);

  result.setDate(result.getDate() + 41);
  result.setHours(23, 59, 59, 999);

  return result;
};

export const addDays = (date: Date, amount: number) => {
  const result = new Date(date);

  result.setDate(result.getDate() + amount);

  return result;
};

export const startOfWeek = (date: Date) => {
  const result = new Date(date);

  const day = result.getDay();

  const daysSinceMonday = day === 0 ? 6 : day - 1;

  result.setDate(result.getDate() - daysSinceMonday);

  result.setHours(0, 0, 0, 0);

  return result;
};

export const endOfWeek = (date: Date) => {
  const result = startOfWeek(date);

  result.setDate(result.getDate() + 6);

  result.setHours(23, 59, 59, 999);

  return result;
};

export const addMonths = (date: Date, amount: number) => {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
};

export const isSameDay = (firstDate: Date, secondDate: Date) => {
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate()
  );
};

export const getDateKey = (date: Date) => {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};
