import { useState } from "react";

/**
 * <img> that quietly hides itself if the file cannot be loaded
 * (for example when offline), so the page layout never shows a broken icon.
 */
export default function SafeImage({ alt = "", ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <img alt={alt} loading="lazy" onError={() => setFailed(true)} {...props} />;
}
