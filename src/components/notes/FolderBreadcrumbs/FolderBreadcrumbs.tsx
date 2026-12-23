import { Link } from "react-router-dom";
import type { NoteFolder } from "../../../services/notes/noteFoldersService";
import "./FolderBreadcrumbs.css";

type FolderBreadcrumbsProps = {
  /** The page that lists the top folders. */
  root: { path: string; label: string };
  folderPath: (folderId: string) => string;
  ancestors: NoteFolder[];
  current: string;
};

export const FolderBreadcrumbs = ({ root, folderPath, ancestors, current }: FolderBreadcrumbsProps) => (
  <nav className="folder-breadcrumbs" aria-label="Brødsmulesti">
    <ol>
      <li>
        <Link to={root.path}>{root.label}</Link>
      </li>

      {ancestors.map((ancestor) => (
        <li key={ancestor.id}>
          <Link to={folderPath(ancestor.id)}>{ancestor.name}</Link>
        </li>
      ))}

      <li aria-current="page">{current}</li>
    </ol>
  </nav>
);
