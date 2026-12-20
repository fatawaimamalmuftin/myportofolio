import { useRef } from "react";
import { useDialogAccessibility } from "../hooks/useDialogAccessibility";

function CommandPalette({ isOpen, onClose, actions, copy }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useDialogAccessibility({
    isOpen,
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!isOpen) return null;

  return (
    <div
      className="command-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="command-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className="command-header">
          <div>
            <p className="command-kicker">{copy.kicker}</p>
            <h2 id="command-palette-title">{copy.title}</h2>
          </div>
          <button
            className="command-close"
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            ref={closeButtonRef}
          >
            ×
          </button>
        </div>

        <div className="command-list" role="group" aria-label={copy.actionsLabel}>
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              className="command-item"
              onClick={action.onSelect}
            >
              <span className="command-item-label">
                <strong>{action.label}</strong>
                <small>{action.description}</small>
              </span>
              {action.shortcut ? <kbd>{action.shortcut}</kbd> : null}
            </button>
          ))}
        </div>

        <p className="command-hint">{copy.hint}</p>
      </div>
    </div>
  );
}

export default CommandPalette;
