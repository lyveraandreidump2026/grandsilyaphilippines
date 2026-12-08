import { useState } from "react";
import { assetUrl } from "../data/siteData.js";

export default function AssetImage({ name, alt, className = "", loading = "lazy" }) {
  const [failed, setFailed] = useState(false);
  const source = failed
    ? assetUrl("images/furniture-placeholder.svg")
    : assetUrl(`images/${name}.jpg`);

  return (
    <img
      src={source}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
