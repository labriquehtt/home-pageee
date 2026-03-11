'use client'

import React from 'react'

interface UiButtonProps {
  onClick?: () => void
  children: React.ReactNode
  ariaLabel?: string
}

export default function UiButton({ onClick, children, ariaLabel }: UiButtonProps) {
  return (
    <>
      <button className="uibtn" onClick={onClick} aria-label={ariaLabel}>
        <div className="uibtn-outer">
          <div className="uibtn-inner">
            <span>{children}</span>
          </div>
        </div>
      </button>

      <style>{`
        .uibtn {
          all: unset;
          cursor: pointer;
          -webkit-tap-highlight-color: rgba(0,0,0,0);
          position: relative;
          border-radius: 100em;
          background-color: rgba(0,0,0,0.75);
          box-shadow:
            -0.15em -0.15em 0.15em -0.075em rgba(5,5,5,0.25),
            0.0375em 0.0375em 0.0675em 0 rgba(5,5,5,0.1);
        }

        .uibtn::after {
          content: "";
          position: absolute;
          z-index: 0;
          width: calc(100% + 0.3em);
          height: calc(100% + 0.3em);
          top: -0.15em;
          left: -0.15em;
          border-radius: inherit;
          background: linear-gradient(
            -135deg,
            rgba(5,5,5,0.5),
            transparent 20%,
            transparent 100%
          );
          filter: blur(0.0125em);
          opacity: 0.25;
          mix-blend-mode: multiply;
        }

        .uibtn-outer {
          position: relative;
          z-index: 1;
          border-radius: inherit;
          transition: box-shadow 300ms ease;
          will-change: box-shadow;
          box-shadow:
            0 0.05em 0.05em -0.01em rgba(5,5,5,1),
            0 0.01em 0.01em -0.01em rgba(5,5,5,0.5),
            0.15em 0.3em 0.1em -0.01em rgba(5,5,5,0.25);
        }

        .uibtn:hover .uibtn-outer {
          box-shadow:
            0 0 0 0 rgba(5,5,5,1),
            0 0 0 0 rgba(5,5,5,0.5),
            0 0 0 0 rgba(5,5,5,0.25);
        }

        .uibtn-inner {
          position: relative;
          z-index: 1;
          border-radius: inherit;
          padding: 0.75em 0.85em;
          background-image: linear-gradient(135deg, rgba(230,230,230,1), rgba(180,180,180,1));
          transition: box-shadow 300ms ease, clip-path 250ms ease, background-image 250ms ease, transform 250ms ease;
          will-change: box-shadow, clip-path, background-image, transform;
          overflow: clip;
          clip-path: inset(0 0 0 0 round 100em);
          box-shadow:
            0 0 0 0 inset rgba(5,5,5,0.1),
            -0.05em -0.05em 0.05em 0 inset rgba(5,5,5,0.25),
            0 0 0 0 inset rgba(5,5,5,0.1),
            0 0 0.05em 0.2em inset rgba(255,255,255,0.25),
            0.025em 0.05em 0.1em 0 inset rgba(255,255,255,1),
            0.12em 0.12em 0.12em inset rgba(255,255,255,0.25),
            -0.075em -0.25em 0.25em 0.1em inset rgba(5,5,5,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .uibtn:hover .uibtn-inner {
          clip-path: inset(clamp(1px, 0.0625em, 2px) clamp(1px, 0.0625em, 2px) clamp(1px, 0.0625em, 2px) clamp(1px, 0.0625em, 2px) round 100em);
          box-shadow:
            0.1em 0.15em 0.05em 0 inset rgba(5,5,5,0.75),
            -0.025em -0.03em 0.05em 0.025em inset rgba(5,5,5,0.5),
            0.25em 0.25em 0.2em 0 inset rgba(5,5,5,0.5),
            0 0 0.05em 0.5em inset rgba(255,255,255,0.15),
            0 0 0 0 inset rgba(255,255,255,1),
            0.12em 0.12em 0.12em inset rgba(255,255,255,0.25),
            -0.075em -0.12em 0.2em 0.1em inset rgba(5,5,5,0.25);
        }

        .uibtn:active .uibtn-inner {
          transform: scale(0.975);
        }

        .uibtn-inner span {
          position: relative;
          z-index: 4;
          font-family: 'Courier New', monospace;
          letter-spacing: -0.02em;
          font-weight: 700;
          color: rgba(0,0,0,0);
          background-image: linear-gradient(135deg, rgba(25,25,25,1), rgba(75,75,75,1));
          -webkit-background-clip: text;
          background-clip: text;
          transition: transform 250ms ease;
          display: flex;
          align-items: center;
          justify-content: center;
          will-change: transform;
          -webkit-user-select: none;
          user-select: none;
          font-size: 1.1em;
        }

        .uibtn:hover .uibtn-inner span {
          transform: scale(0.975);
        }
      `}</style>
    </>
  )
}
