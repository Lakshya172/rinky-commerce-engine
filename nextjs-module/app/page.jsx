import GoldPurityGuide from '../components/GoldPurityGuide';
import JewelleryCareTips from '../components/JewelleryCareTips';
import GoldCalculator from '../components/GoldCalculator';

const karats = [24, 22, 20, 18];

export default function Page() {
  return (
    <>
      <header className="masthead">
        <span className="wordmark">Rinky Jewellers</span>
        <span>University demonstration</span>
      </header>
      <main>
        <h1>Jewellery care <i>&amp;</i> purity guide</h1>
        <div className="guides">
          <GoldPurityGuide karats={karats} />
          <GoldCalculator karats={karats} />
        </div>
        <JewelleryCareTips />
      </main>
    </>
  );
}
