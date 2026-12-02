export default function PhoneMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`phone-scene${compact ? " phone-compact" : ""}`} aria-label="BuildKit mobile application mockup" role="img">
      <div className="phone-shadow" />
      <div className="phone-device">
        <div className="phone-side" />
        <div className="phone-screen">
          <div className="phone-notch" />
          <div className="phone-topline"><span>9:41</span><span>● ● ▰</span></div>
          <div className="app-brand"><span className="mini-mark">B<i>✳</i></span><b>BUILDKIT</b><small>INNOVATION</small></div>
          <div className="app-greeting">PRODUCT STUDIO<br /><b>From idea to launch</b></div>
          <div className="app-card app-card-dark">
            <small>PROJECT PLAN</small><b>Mobile product</b>
            <span>Design &amp; development <i>↗</i></span>
            <div className="app-progress"><i /></div><small>MILESTONE 02 / 03</small>
          </div>
          <div className="app-row"><div><small>NEXT CHECK-IN</small><b>Design review</b></div><span>→</span></div>
          <div className="app-tabs"><i>⌂</i><i>◈</i><i>◉</i><i>☰</i></div>
        </div>
      </div>
      <div className="phone-reflection" />
    </div>
  );
}
