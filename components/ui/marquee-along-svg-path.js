'use client';
/**
 * MarqueeAlongSvgPath: items travel along an SVG path (CSS offset-path), driven by motion.
 * Adapted from the 21st.dev component (TypeScript) to this JavaScript project, with fixes:
 * - each item is its own component, so hooks are no longer called inside a loop;
 * - the path id comes from useId (stable between server and client, no hydration mismatch);
 * - `offsetRotate` keeps items upright when set to '0deg' (logos stay readable);
 * - `paused` stops the motion (pause button, off-screen, reduced motion).
 */
import React, { useCallback, useEffect, useId, useMemo, useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import { cn } from '@/lib/utils';

const wrap = (min, max, value) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

function MarqueeItem({ child, itemIndex, total, repeatIndex, baseOffset, path, easing, offsetRotate, calculateZIndex, enableRollingZIndex, cssVariableInterpolation, draggable, grabCursor, isHovered }) {
  const itemOffset = useTransform(baseOffset, (v) => {
    const position = (itemIndex * 100) / total;
    const wrapped = wrap(0, 100, v + position);
    return `${easing ? easing(wrapped / 100) * 100 : wrapped}%`;
  });
  const distance = useMotionValue(0);
  const zIndex = useTransform(distance, (value) => calculateZIndex(value));

  useEffect(
    () =>
      itemOffset.on('change', (value) => {
        const m = /^([\d.]+)%$/.exec(value);
        if (m) distance.set(parseFloat(m[1]));
      }),
    [itemOffset, distance]
  );

  // Fixed number of hooks per item: cssVariableInterpolation must not change between renders.
  const cssVariables = {};
  for (const { property, from, to } of cssVariableInterpolation) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    cssVariables[property] = useTransform(distance, [0, 100], [from, to]);
  }

  return (
    <motion.div
      className={cn('absolute left-0 top-0', draggable && grabCursor && 'cursor-grab')}
      style={{
        offsetPath: `path('${path}')`,
        offsetDistance: itemOffset,
        offsetRotate,
        zIndex: enableRollingZIndex ? zIndex : undefined,
        willChange: 'offset-distance',
        backfaceVisibility: 'hidden',
        ...cssVariables,
      }}
      aria-hidden={repeatIndex > 0 || undefined}
      onMouseEnter={() => (isHovered.current = true)}
      onMouseLeave={() => (isHovered.current = false)}
    >
      {child}
    </motion.div>
  );
}

export default function MarqueeAlongSvgPath({
  children,
  className,
  path,
  preserveAspectRatio = 'xMidYMid meet',
  showPath = false,
  width = '100%',
  height = '100%',
  viewBox = '0 0 100 100',
  baseVelocity = 5,
  direction = 'normal',
  easing,
  offsetRotate = 'auto',
  paused = false,
  slowdownOnHover = false,
  slowDownFactor = 0.3,
  slowDownSpringConfig = { damping: 50, stiffness: 400 },
  useScrollVelocity = false,
  scrollAwareDirection = false,
  scrollSpringConfig = { damping: 50, stiffness: 400 },
  repeat = 3,
  draggable = false,
  dragSensitivity = 0.2,
  dragVelocityDecay = 0.96,
  dragAwareDirection = false,
  grabCursor = false,
  enableRollingZIndex = true,
  zIndexBase = 1,
  zIndexRange = 10,
  cssVariableInterpolation = [],
  responsive = false,
}) {
  const container = useRef(null);
  const marqueeContainerRef = useRef(null);
  const baseOffset = useMotionValue(0);
  const id = `marquee-path-${useId().replace(/:/g, '')}`;

  // Responsive scaling by direct DOM writes (no re-render)
  useEffect(() => {
    if (!responsive) return;
    const [, , vbW, vbH] = viewBox.split(' ').map(Number);
    const ow = vbW || 100;
    const oh = vbH || 100;
    const update = () => {
      const w = container.current;
      const m = marqueeContainerRef.current;
      if (!w || !m) return;
      const scale = Math.min(w.clientWidth / ow, w.clientHeight / oh);
      const x = (w.clientWidth - ow * scale) / 2;
      const y = (w.clientHeight - oh * scale) / 2;
      m.style.width = `${ow}px`;
      m.style.height = `${oh}px`;
      m.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      m.style.transformOrigin = 'top left';
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(container.current);
    return () => ro.disconnect();
  }, [responsive, viewBox]);

  const items = useMemo(() => {
    const arr = React.Children.toArray(children);
    return arr.flatMap((child, childIndex) =>
      Array.from({ length: repeat }, (_, repeatIndex) => ({
        child,
        repeatIndex,
        itemIndex: repeatIndex * arr.length + childIndex,
        key: `${childIndex}-${repeatIndex}`,
      }))
    );
  }, [children, repeat]);

  const calculateZIndex = useCallback(
    (d) => (enableRollingZIndex ? Math.floor(zIndexBase + (d / 100) * zIndexRange) : undefined),
    [enableRollingZIndex, zIndexBase, zIndexRange]
  );

  const { scrollY } = useScroll();
  const smoothVelocity = useSpring(useVelocity(scrollY), scrollSpringConfig);
  const isHovered = useRef(false);
  const isDragging = useRef(false);
  const dragVelocity = useRef(0);
  const directionFactor = useRef(direction === 'normal' ? 1 : -1);
  const hoverFactor = useMotionValue(1);
  const one = useMotionValue(1);
  const smoothHover = useSpring(hoverFactor, slowDownSpringConfig);
  const velocityFactor = useTransform(useScrollVelocity ? smoothVelocity : one, [0, 1000], [0, 5], { clamp: false });

  useAnimationFrame((_, delta) => {
    if (paused) return;
    if (isDragging.current && draggable) {
      baseOffset.set(baseOffset.get() + dragVelocity.current);
      dragVelocity.current *= 0.9;
      if (Math.abs(dragVelocity.current) < 0.01) dragVelocity.current = 0;
      return;
    }
    hoverFactor.set(isHovered.current && slowdownOnHover ? slowDownFactor : 1);
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000) * smoothHover.get();
    if (scrollAwareDirection) {
      if (velocityFactor.get() < 0) directionFactor.current = -1;
      else if (velocityFactor.get() > 0) directionFactor.current = 1;
    }
    if (useScrollVelocity) moveBy += directionFactor.current * moveBy * velocityFactor.get();
    if (draggable) {
      moveBy += dragVelocity.current;
      if (dragAwareDirection && Math.abs(dragVelocity.current) > 0.1) directionFactor.current = Math.sign(dragVelocity.current);
      if (Math.abs(dragVelocity.current) > 0.01) dragVelocity.current *= dragVelocityDecay;
      else dragVelocity.current = 0;
    }
    baseOffset.set(baseOffset.get() + moveBy);
  });

  const last = useRef({ x: 0, y: 0 });
  const onDown = (e) => {
    if (!draggable || e.pointerType === 'touch') return; // touch keeps native page scroll
    e.currentTarget.setPointerCapture(e.pointerId);
    if (grabCursor) e.currentTarget.style.cursor = 'grabbing';
    isDragging.current = true;
    last.current = { x: e.clientX, y: e.clientY };
    dragVelocity.current = 0;
  };
  const onMove = (e) => {
    if (!draggable || !isDragging.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    const d = Math.hypot(dx, dy);
    dragVelocity.current = (dx > 0 ? d : -d) * dragSensitivity;
    last.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e) => {
    if (!draggable || !isDragging.current) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    isDragging.current = false;
    if (grabCursor) e.currentTarget.style.cursor = 'grab';
  };

  return (
    <div ref={container} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} className={cn('relative', className)}>
      <div ref={marqueeContainerRef} className="relative" style={{ contain: 'layout style' }}>
        <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox={viewBox} preserveAspectRatio={preserveAspectRatio} className="h-full w-full" aria-hidden="true">
          <path id={id} d={path} stroke={showPath ? 'currentColor' : 'none'} fill="none" />
        </svg>
        {items.map(({ child, repeatIndex, itemIndex, key }) => (
          <MarqueeItem
            key={key}
            child={child}
            itemIndex={itemIndex}
            total={items.length}
            repeatIndex={repeatIndex}
            baseOffset={baseOffset}
            path={path}
            easing={easing}
            offsetRotate={offsetRotate}
            calculateZIndex={calculateZIndex}
            enableRollingZIndex={enableRollingZIndex}
            cssVariableInterpolation={cssVariableInterpolation}
            draggable={draggable}
            grabCursor={grabCursor}
            isHovered={isHovered}
          />
        ))}
      </div>
    </div>
  );
}
