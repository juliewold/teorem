// The lecture home of a subject: its lectures as cards. Shown for an address that is not an open lecture.
import { LectureHomeHeader } from "../LectureHomeHeader/LectureHomeHeader";
import { AccessMarker } from "../../content/AccessMarker/AccessMarker";
import type { LectureAccess } from "../../../services/content/contentAccess.ts";
import { coursePageBase, listedLectures, subjectInfo, type LectureCourseConfig } from "../../../services/subjects/lectureCourse.ts";

export function CourseHome({ config, access }: { config: LectureCourseConfig; access: LectureAccess }) {
  const subject = subjectInfo(config.subjectId);
  const base = coursePageBase(config.subjectId);
  return (
    <div className="fl-home">
      <LectureHomeHeader eyebrow={`${subject.code} · NTNU`} title={subject.name} />
      <section className="fl-group">
        <h2>Forelesninger</h2>
        <div className="fl-grid">
          {listedLectures(config).map(lecture => {
            const open = lecture.status === "ready";
            const navn = <><span className="fl-lec-no">{lecture.heading}</span><span className="fl-lec-name">{lecture.title}</span></>;
            return (
              <article key={lecture.key} className={open ? "fl-lec" : "fl-lec is-pending"} aria-disabled={open ? undefined : true}>
                <div className="fl-lec-head">
                  {open ? <a className="fl-lec-main" href={`${base}/${lecture.key}`}>{navn}</a> : <span className="fl-lec-main">{navn}</span>}
                  {open && <AccessMarker locked={access.locked.has(lecture.key)} free={access.free.has(lecture.key)} />}
                </div>
                {!open && <p className="fl-merk">Ikke tilgjengelig ennå</p>}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
