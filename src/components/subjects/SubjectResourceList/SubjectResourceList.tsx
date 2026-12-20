import "./SubjectResourceList.css";
import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { Lock } from "lucide-react";
import { ContentLink } from "../../auth/ContentAccess/ContentAccess";

export type SubjectResource = {
  id: string;
  title: string;
  description?: string;
  icon: LucideIcon;
  link: string;
  /** A colour from the palette, such as var(--purple). */
  tone?: string;
  /** Shown but not clickable, for resources that are still being built. */
  locked?: boolean;
};

/** A compact list of resources: an icon in the resource's colour, the title and one short line of description. */
export function SubjectResourceList({ resources, id }: { resources: SubjectResource[]; id?: string }) {
  return <ul className="subject-resource-list" id={id}>
    {resources.map(resource => {
      const Icon = resource.icon;
      const content = <>
        <span className="subject-resource-icon" aria-hidden="true"><Icon size={18} strokeWidth={1.9} /></span>
        <span className="subject-resource-text">
          <span className="subject-resource-title">{resource.title}</span>
          {resource.description && <span className="subject-resource-description">{resource.description}</span>}
        </span>
        {resource.locked && <Lock className="subject-resource-lock" size={13} aria-label="Under utvikling" />}
      </>;
      const style = resource.tone ? { "--tone": resource.tone } as CSSProperties : undefined;
      return <li key={resource.id}>
        {resource.locked
          ? <div className="subject-resource is-locked" style={style}>{content}</div>
          : <ContentLink to={resource.link} className="subject-resource" style={style}>{content}</ContentLink>}
      </li>;
    })}
  </ul>;
}
