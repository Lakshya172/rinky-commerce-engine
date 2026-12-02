import GoldPurityGuide from '../components/GoldPurityGuide';
import JewelleryCareTips from '../components/JewelleryCareTips';
import GoldCalculator from '../components/GoldCalculator';

const karats = [24, 22, 20, 18];

export default function Page() {
  return (
    <>
      <header className="masthead">
        <div className="wrap nav-inner">
          <a className="brand" href="#guide">
            <img src="/logo-icon.svg" alt="" width="42" height="42" />
            <span>Rinky Jewellers<small>Awas Vikas · Kanpur</small></span>
          </a>
          <nav aria-label="Guide sections">
            <a href="#purity-title">Gold purity</a>
            <a href="#calculator-title">Calculator</a>
            <a href="#care-title">Care tips</a>
          </nav>
        </div>
      </header>
      <main id="guide">
        <div className="page-hero">
          <div className="wrap">
            <h1>Jewellery care &amp; purity guide</h1>
            <span className="ornament" aria-hidden="true">✦ ✦ ✦</span>
          </div>
        </div>
        <div className="wrap content">
          <div className="guides">
            <GoldPurityGuide karats={karats} />
            <GoldCalculator karats={karats} />
          </div>
          <JewelleryCareTips />
        </div>
      </main>
      <footer>
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <img src="/logo-icon.svg" alt="" width="32" height="32" />
            Rinky Jewellers
          </div>
          <span>Elegance You Can Wear</span>
        </div>
      </footer>
    </>
  );
}
