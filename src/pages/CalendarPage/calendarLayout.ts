import { subjects } from "../../subjects/registry";
import type { CalendarOccurrence } from "./calendarEvents";

export type PositionedCalendarOccurrence = {
  occurrence: CalendarOccurrence;
  columnIndex: number;
  columnCount: number;
};

export const getScheduleTop = (date: Date) => {
  const scheduleStartHour = 8;

  const hoursFromStart =
    date.getHours() - scheduleStartHour + date.getMinutes() / 60;

  return hoursFromStart * WEEK_HOUR_HEIGHT;
};

export const getSubjectColorClass = (subjectId: string | null) => {
  const subject = subjects.find(
    (currentSubject) => currentSubject.id === subjectId,
  );

  return subject?.color
    ? `calendar-subject-${subject.color}`
    : "calendar-subject-default";
};

export const hasEventDuration = (occurrence: CalendarOccurrence) => {
  return (
    occurrence.end !== null &&
    occurrence.end.getTime() > occurrence.start.getTime()
  );
};

export const getComparableOccurrenceEnd = (occurrence: CalendarOccurrence) => {
  if (occurrence.end && occurrence.end.getTime() > occurrence.start.getTime()) {
    return occurrence.end.getTime();
  }

  return (
    occurrence.start.getTime() + DEFAULT_EVENT_DURATION_MINUTES * 60 * 1000
  );
};

export const positionOverlappingOccurrences = (
  occurrences: CalendarOccurrence[],
): PositionedCalendarOccurrence[] => {
  const sortedOccurrences = [...occurrences].sort(
    (firstOccurrence, secondOccurrence) =>
      firstOccurrence.start.getTime() - secondOccurrence.start.getTime(),
  );

  const result: PositionedCalendarOccurrence[] = [];

  let currentGroup: CalendarOccurrence[] = [];
  let currentGroupEnd = 0;

  const positionCurrentGroup = () => {
    if (currentGroup.length === 0) {
      return;
    }

    const columnEndTimes: number[] = [];

    const positionedGroup = currentGroup.map((occurrence) => {
      const occurrenceStart = occurrence.start.getTime();

      let columnIndex = columnEndTimes.findIndex(
        (columnEndTime) => columnEndTime <= occurrenceStart,
      );

      if (columnIndex === -1) {
        columnIndex = columnEndTimes.length;
        columnEndTimes.push(getComparableOccurrenceEnd(occurrence));
      } else {
        columnEndTimes[columnIndex] = getComparableOccurrenceEnd(occurrence);
      }

      return {
        occurrence,
        columnIndex,
      };
    });

    const columnCount = columnEndTimes.length;

    positionedGroup.forEach(({ occurrence, columnIndex }) => {
      result.push({
        occurrence,
        columnIndex,
        columnCount,
      });
    });

    currentGroup = [];
    currentGroupEnd = 0;
  };

  sortedOccurrences.forEach((occurrence) => {
    const occurrenceStart = occurrence.start.getTime();
    const occurrenceEnd = getComparableOccurrenceEnd(occurrence);

    if (currentGroup.length > 0 && occurrenceStart >= currentGroupEnd) {
      positionCurrentGroup();
    }

    currentGroup.push(occurrence);

    currentGroupEnd = Math.max(currentGroupEnd, occurrenceEnd);
  });

  positionCurrentGroup();

  return result;
};

export const getOccurrenceHorizontalStyle = (
  columnIndex: number,
  columnCount: number,
  edgeInset: number,
) => {
  const leftPercentage = (columnIndex / columnCount) * 100;

  const rightPercentage = ((columnCount - columnIndex - 1) / columnCount) * 100;

  return {
    left: `calc(${leftPercentage}% + ${edgeInset}px)`,
    right: `calc(${rightPercentage}% + ${edgeInset}px)`,
  };
};

export const WEEK_HOUR_HEIGHT = 56;

export const DEFAULT_EVENT_DURATION_MINUTES = 45;
