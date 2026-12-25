function ComicSticker({
  children,
  variant = 'yellow',
  shape = 'tag',
  tilt = 0,
  className = '',
}) {
  if (shape === 'starburst') {
    return (
      <div className={`starburst ${className}`} aria-hidden="true">
        <span className="starburst__outline" />
        <span className="starburst__text">{children}</span>
      </div>
    );
  }

  return (
    <span
      className={`sticker sticker--${variant} sticker--${shape} ${className}`}
      style={{ '--sticker-tilt': `${tilt}deg` }}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

export default ComicSticker;
