import type { LectureAppDefinition } from "../../../components/lecture/LectureTopicPage/lectureApp";
import { READY_LECTURES } from "./lectureIndex";
import { ForelesningerApp } from "./forside-oppstart";

// Det forelesningssiden trenger for dette faget. Se LectureAppDefinition.
export const lectureApp: LectureAppDefinition = {
  lectureTitle: segment => READY_LECTURES.find(item => item.key === segment)?.title,
  rootClassName: segment => (segment ? `fl-root itgk fl-lec-${segment}` : "fl-root itgk"),
  Page: ({ path }) => <ForelesningerApp path={path} />,
};
