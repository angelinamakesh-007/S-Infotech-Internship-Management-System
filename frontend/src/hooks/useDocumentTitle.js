import { useEffect } from "react";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | S Infotech` : "S Infotech – Sudhan Infotech Pvt Ltd";
  }, [title]);
}
