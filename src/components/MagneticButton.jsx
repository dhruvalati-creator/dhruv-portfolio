import React, { useRef, useState } from 'react';

export default function MagneticButton({
  children,
  className = '',
  strength = 0.26,
  as = 'button',
  href,
  to,
  onClick,
  target,
  rel,
  type = 'button',
  style: customStyle,
  ...rest
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style = {
    ...customStyle,
    transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
  };

  if (typeof as !== 'string') {
    const Component = as;
    return (
      <span className="magnetic-wrap" ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave}>
        <Component
          to={to}
          href={href}
          onClick={onClick}
          className={`btn-aurora ${className}`}
          style={style}
          data-magnetic="true"
          {...rest}
        >
          {children}
        </Component>
      </span>
    );
  }

  if (as === 'a') {
    return (
      <span className="magnetic-wrap" ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave}>
        <a
          href={href}
          target={target}
          rel={rel}
          onClick={onClick}
          className={`btn-aurora ${className}`}
          style={style}
          data-magnetic="true"
          {...rest}
        >
          {children}
        </a>
      </span>
    );
  }

  return (
    <span className="magnetic-wrap" ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <button
        type={type}
        onClick={onClick}
        className={`btn-aurora ${className}`}
        style={style}
        data-magnetic="true"
        {...rest}
      >
        {children}
      </button>
    </span>
  );
}
