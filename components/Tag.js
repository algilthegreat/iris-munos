// Outline label. As a toggle (filters) pass `pressed` and `onClick`.
export default function Tag({ children, pressed, onClick, className = '' }) {
  if (onClick)
    return (
      <button type="button" className={`tag ${className}`} aria-pressed={!!pressed} onClick={onClick}>
        {children}
      </button>
    );
  return <span className={`tag ${className}`}>{children}</span>;
}
