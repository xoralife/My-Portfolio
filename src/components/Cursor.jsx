import { useEffect } from 'react';

const Cursor = () => {
  useEffect(() => {
    let cursor = document.querySelector('.cursor');
    let cursorInner = document.querySelector('.cursor-inner');
    let cursorOuter = document.querySelector('.cursor-outer');

    const moveCursor = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      
      cursor.style.left = `${x}px`;
      cursor.style.top = `${y}px`;
      
      cursorInner.style.left = `${x}px`;
      cursorInner.style.top = `${y}px`;
    };

    const growCursor = (e) => {
      const el = e.currentTarget;
      cursorInner.classList.add('grow');
      el.addEventListener('mouseleave', shrinkCursor);
    };

    const shrinkCursor = () => {
      cursorInner.classList.remove('grow');
    };

    document.addEventListener('mousemove', moveCursor);
    
    document.querySelectorAll('a, button, [role="button"], .project-card').forEach(el => {
      el.addEventListener('mouseenter', growCursor);
    });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      document.querySelectorAll('a, button, [role="button"], .project-card').forEach(el => {
        el.removeEventListener('mouseenter', growCursor);
        el.removeEventListener('mouseleave', shrinkCursor);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor fixed z-50 pointer-events-none mix-blend-difference w-4 h-4 bg-accent rounded-full border-2 border-accent blur-sm duration-300" />
      <div className="cursor-inner fixed z-40 pointer-events-none w-8 h-8 bg-accent/30 rounded-full blur duration-200" />
      <div className="cursor-outer fixed z-30 pointer-events-none w-12 h-12 bg-accent/20 rounded-full blur-xl duration-300" />
    </>
  );
};

export default Cursor;
