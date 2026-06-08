export default function SmartImage({ src, alt, className = "", fallbackClass = "" }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        onError={(event) => {
          event.currentTarget.style.display = "none";
          event.currentTarget.nextElementSibling?.classList.remove("hidden");
        }}
      />
      <div className={`hidden absolute inset-0 ${fallbackClass || "asset-fallback"}`}>
        <span>{alt}</span>
      </div>
    </div>
  );
}
