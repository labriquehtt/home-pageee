'use client'

export default function HTTSphere() {
  return (
    <div className="w-full flex justify-center items-center py-24">
      <div className="sphere-wrap">
        {/* Sphère en verre */}
        <div className="sphere">
          {/* Reflet haut-gauche */}
          <div className="sphere-glare" />
          {/* Texte HTT// en 3D */}
          <div className="sphere-text">
            <span>HTT//</span>
          </div>
        </div>
      </div>

      <style>{`
        .sphere-wrap {
          perspective: 800px;
        }

        .sphere {
          position: relative;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: radial-gradient(
            circle at 38% 35%,
            rgba(255, 255, 255, 0.45) 0%,
            rgba(255, 255, 255, 0.15) 30%,
            rgba(200, 195, 210, 0.08) 60%,
            rgba(100, 80, 140, 0.12) 100%
          );
          box-shadow:
            inset -25px -25px 50px rgba(0, 0, 0, 0.08),
            inset 15px 15px 35px rgba(255, 255, 255, 0.5),
            0 30px 80px rgba(0, 0, 0, 0.12),
            0 0 0 1px rgba(255, 255, 255, 0.35);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          animation: sphere-float 6s ease-in-out infinite;
        }

        /* Reflet brillant haut gauche */
        .sphere-glare {
          position: absolute;
          top: 14%;
          left: 16%;
          width: 35%;
          height: 22%;
          border-radius: 50%;
          background: radial-gradient(
            ellipse at center,
            rgba(255, 255, 255, 0.7) 0%,
            rgba(255, 255, 255, 0.0) 100%
          );
          transform: rotate(-25deg);
          pointer-events: none;
        }

        /* Texte HTT// avec effet 3D */
        .sphere-text {
          position: relative;
          z-index: 1;
          transform: perspective(300px) rotateX(8deg);
        }

        .sphere-text span {
          display: block;
          font-family: 'Courier New', monospace;
          font-size: 2.4rem;
          font-weight: 900;
          letter-spacing: 0.08em;
          color: rgba(15, 10, 25, 0.75);
          text-shadow:
            0px 1px 0px rgba(255,255,255,0.6),
            0px -1px 0px rgba(0,0,0,0.2),
            2px 4px 12px rgba(0,0,0,0.15);
          user-select: none;
        }

        /* Lévitation douce */
        @keyframes sphere-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  )
}
