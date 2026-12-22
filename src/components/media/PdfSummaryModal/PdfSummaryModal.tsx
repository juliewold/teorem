import "./PdfSummaryModal.css";
import { X } from "lucide-react";
import { IconButton } from "../../ui/Button/Button";
import { Dialog } from "../../ui/Dialog/Dialog";

type PdfSummaryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export const PdfSummaryModal = ({
  isOpen,
  onClose,
  children,
}: PdfSummaryModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <Dialog title="Oppsummering" header="none" size="large" className="pdf-summary-modal" onClose={onClose}>
      <IconButton label="Lukk oppsummering" className="pdf-summary-modal-close" onClick={onClose}><X size={22} /></IconButton>
      <div className="pdf-summary-modal-content">{children}</div>
    </Dialog>
  );
};
