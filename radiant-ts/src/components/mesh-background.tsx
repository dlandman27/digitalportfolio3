'use client'

export function MeshBackground() {
  return (
    <>
      <style jsx>{`
        @keyframes backgroundMove {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 30px 30px;
          }
        }
        
        .mesh-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            linear-gradient(90deg, transparent 95%, rgba(255, 140, 0, 0.08) 95%),
            linear-gradient(transparent 95%, rgba(255, 140, 0, 0.08) 95%);
          background-size: 30px 30px;
          animation: backgroundMove 60s linear infinite;
          z-index: -1;
          pointer-events: none;
        }
      `}</style>
      <div className="mesh-bg" />
    </>
  )
}

