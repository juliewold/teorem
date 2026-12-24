import { lazy } from "react";
import { LectureLoadError } from "../../../components/lecture/LectureLoadError/LectureLoadError";

// The lecture material is large, so its code is loaded only when a lecture page is opened.
// Without the catch, a failed download would take down the whole app, since no error boundary is above the route.
export const LazyForelesningerPage = lazy(() =>
  import("./ForelesningerPage")
    .then(module => ({ default: module.ForelesningerPage }))
    .catch(error => {
      console.error("Kunne ikke laste forelesningssiden:", error);
      return { default: LectureLoadError };
    })
);
