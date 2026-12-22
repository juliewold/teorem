import type { LectureAppDefinition } from "../../../components/lecture/LectureTopicPage/lectureApp";
import { COURSE_LECTURES } from "./lectureIndex";
import { ForelesningerApp } from "./forside-oppstart";

// Det forelesningssiden trenger for dette faget. Se LectureAppDefinition.
export const lectureApp: LectureAppDefinition = {
  lectureTitle: segment => COURSE_LECTURES.find(item => item.ready && `f${item.no}` === segment)?.title,
  rootClassName: (segment, lectureTitle) => (lectureTitle ? `fl-root fl-lec-${(segment ?? "").slice(1)}` : "fl-root"),
  Page: ({ path }) => <ForelesningerApp path={path} />,
};
