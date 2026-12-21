import { useMemo, type ReactNode } from "react";
import { RichText } from "../../pages/subjects/curriculum/curriculumShared";

export function StablePreviewSize({ children, alternatives }: {
  children: ReactNode;
  alternatives: ReactNode[];
}) {
  return <div className="stable-preview-size">
    <div>{children}</div>
    {alternatives.map((alternative, index) => (
      <div key={index} className="stable-preview-measure" aria-hidden="true">{alternative}</div>
    ))}
  </div>;
}

export function AnimationCaption({ caption, alternatives }: { caption: string; alternatives?: string[] }) {
  const samples = useMemo(() => alternatives?.map(text => <p className="lp-anim-caption"><RichText>{text}</RichText></p>), [alternatives]);
  const visible = <p className="lp-anim-caption" aria-live="polite"><RichText>{caption}</RichText></p>;
  return samples ? (
    <StablePreviewSize alternatives={samples}>
      {visible}
    </StablePreviewSize>
  ) : visible;
}
