// Page container: carries the page's theme (data-theme) and its colour variables.
export default function PageShell({ theme = 'creme', children, className = '' }) {
  return (
    <div data-theme={theme} className={`page ${className}`}>
      {children}
    </div>
  );
}
