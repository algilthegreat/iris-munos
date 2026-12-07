// Joins class names, skipping falsy values (shadcn-style `cn`, without extra dependencies).
export function cn(...classes) {
  return classes.flat().filter(Boolean).join(' ');
}
