import { Fragment } from "react";
import { rt } from "../../../../components/lesson/teachingText";

/** The text of a step. [[sqkey:7]] and [[sqo:7]] are small copies of the boxes in the figure. The other marks, as [[vptr:S.top]], are the shared ones. */
export function stepText(text: string) {
  return text.split(/(\[\[(?:sqkey|sqo):[^\]]+\]\])/).map((part, i) => {
    const box = part.match(/^\[\[(sqkey|sqo):([^\]]+)\]\]$/);
    return box ? <span key={i} className={`sqel ${box[1]}`}>{box[2]}</span> : <Fragment key={i}>{rt(part)}</Fragment>;
  });
}
