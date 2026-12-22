import "./Dialog.css";
import { useId, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { IconButton } from "../Button/Button";

type DialogProps = {
  title: string;
  /** Short purple line above the title, for example the subject or the kind of action. */
  label?: string;
  size?: "small" | "medium" | "large";
  /** Called for Escape, a click outside and the close button. Leave it out when the reader has to choose. */
  onClose?: () => void;
  /** While saving: the dialog cannot be closed. */
  busy?: boolean;
  /** "none" when the content has its own heading. The title is still read aloud. */
  header?: "full" | "none";
  className?: string;
  children: ReactNode;
};

/**
 * Modal dialog. Render it only while it is open. The native element keeps focus inside, makes the page behind inert and
 * gives focus back when it closes. It is placed directly in the body, so styles for the page or lecture around it do not
 * reach it. Mark the field that should get focus with data-autofocus.
 */
export function Dialog({ title, label, size = "small", onClose, busy = false, header = "full", className = "", children }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const canClose = Boolean(onClose) && !busy;

  // The content is rendered once the dialog is open, so fields that fit their height to the text can be measured.
  const [isOpen, setIsOpen] = useState(false);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    setIsOpen(true);
    return () => element.close();
  }, []);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (isOpen) (element?.querySelector<HTMLElement>("[data-autofocus]") ?? element)?.focus();
  }, [isOpen]);

  function closeFromBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (!canClose || event.target !== event.currentTarget) return;
    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) onClose?.();
  }

  return createPortal(
    <dialog
      ref={dialog}
      tabIndex={-1}
      className={`ui-dialog is-${size} ${className}`.trim()}
      aria-label={header === "none" ? title : undefined}
      aria-labelledby={header === "full" ? titleId : undefined}
      onMouseDown={closeFromBackdrop}
      onCancel={event => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        if (canClose) onClose?.();
      }}
      onClose={event => {
        // Browsers may close the dialog on a second Escape without asking. Keep the element and the state in step.
        const element = event.currentTarget;
        if (event.target !== element || element.open || !element.isConnected) return;
        if (canClose) onClose?.();
        else element.showModal();
      }}
    >
      {header === "full" && (
        <header className="ui-dialog-header">
          <div>
            {label && <p className="ui-dialog-label">{label}</p>}
            <h2 id={titleId}>{title}</h2>
          </div>
          {onClose && <IconButton label="Lukk" disabled={busy} onClick={onClose}><X size={20} /></IconButton>}
        </header>
      )}
      {isOpen && children}
    </dialog>,
    document.body,
  );
}

/** The row of buttons at the end of a dialog. The main action comes last. */
export function DialogActions({ children }: { children: ReactNode }) {
  return <div className="ui-dialog-actions">{children}</div>;
}
