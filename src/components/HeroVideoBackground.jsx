export default function HeroVideoBackground({
  src = '/hero-combined.mp4',
  poster,
  parallaxRef,
  scrimRef,
}) {
  return (
    <div className="hero__media" aria-hidden="true">
      <div className="hero__video-parallax" ref={parallaxRef}>
        <video
          src={src}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="hero__video hero__video--single"
        />
      </div>
      <div className="hero__scrim" ref={scrimRef} />
      <div className="hero__glow" />
      <div className="hero__bottom-fade" />
    </div>
  );
}
