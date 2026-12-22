import type { CalendarEvent, CalendarEventType } from "../../services/calendarService";
import { addDays, getDateKey } from "./calendarDates";

export type CalendarOccurrence = {
  id: string;
  sourceEventId: string;
  subjectId: string | null;
  title: string;
  eventType: CalendarEventType;
  start: Date;
  end: Date | null;
  allDay: boolean;
  location: string;
};

export const getOccurrenceEnd = (event: CalendarEvent, occurrenceStart: Date) => {
  if (!event.endAt) {
    return null;
  }

  const originalStart = new Date(event.startAt);

  const originalEnd = new Date(event.endAt);

  const duration = originalEnd.getTime() - originalStart.getTime();

  return new Date(occurrenceStart.getTime() + duration);
};

export const expandCalendarEvents = (
  events: CalendarEvent[],
  rangeStart: Date,
  rangeEnd: Date,
): CalendarOccurrence[] => {
  const occurrences: CalendarOccurrence[] = [];

  events.forEach((event) => {
    const firstStart = new Date(event.startAt);

    if (event.recurrenceType === "none") {
      if (firstStart >= rangeStart && firstStart <= rangeEnd) {
        occurrences.push({
          id: `${event.id}-${getDateKey(firstStart)}`,
          sourceEventId: event.id,
          subjectId: event.subjectId,
          title: event.title,
          eventType: event.eventType,
          start: firstStart,
          end: event.endAt ? new Date(event.endAt) : null,
          allDay: event.allDay,
          location: event.location,
        });
      }

      return;
    }

    if (event.recurrenceType === "weekly") {
      const recurrenceEnd = event.recurrenceUntil
        ? new Date(`${event.recurrenceUntil}T23:59:59`)
        : rangeEnd;

      let occurrenceStart = new Date(firstStart);

      while (occurrenceStart <= rangeEnd && occurrenceStart <= recurrenceEnd) {
        if (occurrenceStart >= rangeStart) {
          occurrences.push({
            id: `${event.id}-${getDateKey(occurrenceStart)}`,
            sourceEventId: event.id,
            subjectId: event.subjectId,
            title: event.title,
            eventType: event.eventType,
            start: new Date(occurrenceStart),
            end: getOccurrenceEnd(event, occurrenceStart),
            allDay: event.allDay,
            location: event.location,
          });
        }

        occurrenceStart = addDays(occurrenceStart, 7);
      }
    }
  });

  return occurrences.sort(
    (firstOccurrence, secondOccurrence) =>
      firstOccurrence.start.getTime() - secondOccurrence.start.getTime(),
  );
};
