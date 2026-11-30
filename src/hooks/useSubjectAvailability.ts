import { useEffect, useState } from "react";

import {
  getSubjectIdsWithDatabaseContent,
  isSubjectAvailable,
} from "../services/subjects/subjectContent";

type AvailabilityState = {
  key: string;
  databaseSubjectIds: Set<string> | null;
};

/**
 * Checks which subjects have content with one batched request per table.
 * isChecked is false until the check has finished; isAvailable treats unfinished
 * and failed checks as available.
 */
export const useSubjectAvailability = (subjectIds: string[]) => {
  const key = [...new Set(subjectIds)].sort().join(",");

  const [state, setState] = useState<AvailabilityState | null>(null);

  useEffect(() => {
    if (key === "") {
      return;
    }

    let isCurrent = true;

    const loadAvailability = async () => {
      try {
        const databaseSubjectIds = await getSubjectIdsWithDatabaseContent(
          key.split(","),
        );

        if (isCurrent) {
          setState({ key, databaseSubjectIds });
        }
      } catch (error) {
        console.error("Kunne ikke sjekke innholdet i fagene:", error);

        if (isCurrent) {
          setState({ key, databaseSubjectIds: null });
        }
      }
    };

    loadAvailability();

    return () => {
      isCurrent = false;
    };
  }, [key]);

  const isChecked = key === "" || (state !== null && state.key === key);
  const databaseSubjectIds = isChecked && state ? state.databaseSubjectIds : null;

  return {
    isChecked,
    isAvailable: (subjectId: string) =>
      isSubjectAvailable(subjectId, databaseSubjectIds),
  };
};
