import { useState } from "react";

/**
 * Avatar voor Google-reviews. Probeert de profielfoto; faalt die (adblocker,
 * verlopen URL), dan tonen we lokaal gerenderde initialen in de huisstijl —
 * exact dezelfde look als de eerdere ui-avatars.com fallback, maar zonder
 * extern verzoek en zonder kans op een oneindige onError-lus.
 */
const ReviewAvatar = ({
  name,
  photoUrl,
  sizeClass = "w-8 h-8",
  textClass = "text-[11px]",
}: {
  name: string;
  photoUrl?: string;
  sizeClass?: string;
  textClass?: string;
}) => {
  const [failed, setFailed] = useState(false);

  if (!photoUrl || failed) {
    const initials = name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("");
    return (
      <span
        aria-hidden="true"
        className={`${sizeClass} ${textClass} rounded-full shrink-0 flex items-center justify-center font-body font-bold`}
        style={{ backgroundColor: "#2a2018", color: "#c4a882" }}
      >
        {initials || "•"}
      </span>
    );
  }

  return (
    <img
      src={photoUrl}
      alt={name}
      loading="lazy"
      className={`${sizeClass} rounded-full object-cover shrink-0`}
      onError={() => setFailed(true)}
    />
  );
};

export default ReviewAvatar;
