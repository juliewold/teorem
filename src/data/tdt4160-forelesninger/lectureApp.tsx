import type { LectureAppDefinition } from "../../components/lecture/LectureTopicPage/lectureApp";
import { VISIBLE_LECTURES } from "./lectureIndex";
import { LECTURE_BASE } from "./routes";
import { ForelesningerApp } from "./forside-oppstart";

// Det forelesningssiden trenger for dette faget. Se LectureAppDefinition.
export const lectureApp: LectureAppDefinition = {
  base: LECTURE_BASE,
  lectureTitle: segment => VISIBLE_LECTURES.find(item => item.ready && item.key === segment)?.title,
  rootClassName: segment => (segment ? `fl-root fl-lec-${segment}` : "fl-root"),
  Page: ({ path }) => <ForelesningerApp path={path} />,
};
