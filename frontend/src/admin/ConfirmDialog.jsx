import { useEffect, useRef } from "react";

/** Modal confirmation used before destructive or hard-to-undo actions. */
export default function ConfirmDialog({
  open, title, message, confirmLabel = "Confirm", danger = false, busy = false, onConfirm, onCancel,
}) {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    cancelRef.current?.focus();
    const onKey = (event) => event.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;
  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dlg-title"
        onClick={(event) => event.stopPropagation()}>
        <h3 id="dlg-title">{title}</h3>
        <p className="muted" style={{ margin: 0 }}>{message}</p>
        <div className="dialog-actions">
          <button ref={cancelRef} className="btn btn-outline" onClick={onCancel} disabled={busy}>Cancel</button>
          <button className={`btn ${danger ? "btn-danger" : "btn-primary"}`} onClick={onConfirm} disabled={busy}>
            {busy ? <span className="spinner" /> : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
