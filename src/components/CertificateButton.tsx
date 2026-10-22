import type { ReactNode } from "react";
import { useCertificateViewer } from "./certificate-context";

/** Button that opens the certificate viewer for a certificate id. */
export default function CertificateButton({
  id,
  className = "link-btn",
  children,
  label,
}: {
  id: string;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  const { open } = useCertificateViewer();
  return (
    <button type="button" className={className} data-cert={id} aria-label={label} onClick={() => open(id)}>
      {children}
    </button>
  );
}
