import { createContext, useContext } from "react";

export interface ViewerContextValue {
  open: (id: string) => void;
}

export const ViewerContext = createContext<ViewerContextValue>({ open: () => {} });

export function useCertificateViewer() {
  return useContext(ViewerContext);
}
