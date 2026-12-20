/** How far a tall section has been scrolled while its sticky child stays put, from 0 to 1. */
export function scrollProgress(section: HTMLElement) {
  const { top, height } = section.getBoundingClientRect();
  const room = height - window.innerHeight;
  return room > 0 ? Math.min(Math.max(-top / room, 0), 1) : 0;
}
