import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { certificates } from "@/data/certificates";
import type { Certificate } from "@/types";
import { ViewerContext } from "./certificate-context";
import { CloseIcon } from "./Icons";

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export default function CertificateViewerProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<Certificate | null>(null);
  const [zoom, setZoom] = useState(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((id: string) => {
    const cert = certificates.find((c) => c.id === id);
    if (!cert) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    setZoom(1);
    setCurrent(cert);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (current && dialog && !dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        window.open(current.pdf, "_blank", "noopener");
      }
    }
    document.body.classList.toggle("modal-open", Boolean(current));
  }, [current]);

  const handleClose = useCallback(() => {
    setCurrent(null);
    openerRef.current?.focus({ preventScroll: true });
  }, []);

  const value = useMemo(() => ({ open }), [open]);
  const clamp = (z: number) => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z));

  return (
    <ViewerContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        className="modal"
        aria-labelledby="modalTitle"
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {current && (
          <>
            <div className="modal-bar">
              <div className="modal-meta">
                <h3 id="modalTitle">{current.title}</h3>
                <p>{current.organization}</p>
              </div>
              <div className="modal-tools">
                <button type="button" className="tool" aria-label="Zoom out" onClick={() => setZoom((z) => clamp(z - 0.5))}>
                  −
                </button>
                <button type="button" className="tool" aria-label="Zoom in" onClick={() => setZoom((z) => clamp(z + 0.5))}>
                  +
                </button>
                <button type="button" className="tool wide" aria-label="Reset zoom" onClick={() => setZoom(1)}>
                  Fit
                </button>
                <button
                  type="button"
                  className="tool"
                  aria-label="Close certificate viewer"
                  onClick={() => dialogRef.current?.close()}
                >
                  <CloseIcon size={20} />
                </button>
              </div>
            </div>
            <div className="modal-stage" tabIndex={0} aria-label="Certificate preview, scrollable">
              <img
                src={current.image.src}
                width={current.image.width}
                height={current.image.height}
                alt={current.alt}
                decoding="async"
                style={{ width: `${zoom * 100}%`, height: "auto" }}
              />
            </div>
            <div className="modal-foot">
              <a href={current.pdf} target="_blank" rel="noopener noreferrer">
                Open original PDF in a new tab
              </a>
            </div>
          </>
        )}
      </dialog>
    </ViewerContext.Provider>
  );
}
