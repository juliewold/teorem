import { useOutletContext } from "react-router-dom";
import type { PrivateTree } from "../../../services/notes/privateNoteTree";

export type PrivateNotesContext = PrivateTree & {
  /** The top folder of the subject that is open. Null on the overview and for notes outside every subject. */
  subjectFolder: string | null;
  /** Reads everything again, without a loading state. */
  refresh: () => Promise<void>;
  /** Shows a new title in the side panel while it is written. */
  showTitle: (noteId: string, title: string) => void;
};

export const usePrivateNotes = () => useOutletContext<PrivateNotesContext>();
