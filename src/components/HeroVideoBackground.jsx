export default function HeroVideoBackground({
  src = '/hero-combined.mp4',
  poster,
  videoRef,
  parallaxRef,
  scrimRef,
  frameRef,
}) {
  return (
    <div className="hero__media" aria-hidden="true">
      <div className="hero__video-parallax" ref={parallaxRef}>
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          playsInline
          preload="auto"
          className="hero__video hero__video--single"
        />
      </div>
      <div className="hero__scrim" ref={scrimRef} />
      <div className="hero__arch-frame" ref={frameRef}>
        <span className="hero__arch-line hero__arch-line--v1" />
        <span className="hero__arch-line hero__arch-line--v2" />
        <span className="hero__arch-line hero__arch-line--h1" />
      </div>
      <div className="hero__bottom-fade" />
    </div>
  );
}
