import SEOHead from "../../components/seo/SEOHead"

export default function About() {
  return (
    <div className="container-px mx-auto py-12">
      <SEOHead title="About | Fund Spinner" description="Our mission is to simplify finance with trustworthy loans, investments, and advisory." />
      <h1 className="heading-font text-4xl">About Fund Spinner</h1>
      <p className="mt-3 max-w-3xl text-[var(--muted)]">We deliver premium financial solutions—combining expertise, compliance, and customer-first service.</p>

      <section className="mt-10 card p-6">
        <h2 className="heading-font text-2xl">What is an Asset Management Company (AMC)?</h2>
        <p className="mt-2 text-[var(--muted)]">An Asset Management Company (AMC) invests pooled funds from investors into diversified securities to optimize returns for a fee. Portfolios balance high-risk and low-risk assets like equity, debt, real estate, bonds, and more.</p>
        <p className="mt-2 text-[var(--muted)]">Before selecting any security, AMCs consider industry, market, return, and political risks to meet return targets. For example, debt funds prefer bonds and government securities, while equity-oriented funds invest in shares with higher risk/return.</p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="card p-6">
          <h3 className="heading-font text-xl">How are funds managed by an AMC?</h3>
          <ol className="mt-3 list-decimal pl-5 text-[var(--muted)]">
            <li className="mt-1">
              <span className="font-semibold">Market Research and Analysis:</span> AMCs study trends, macro/micro factors, and policies to select outperforming securities.
            </li>
            <li className="mt-1">
              <span className="font-semibold">Asset Allocation:</span> Funds are allocated based on objectives; equity/debt mix varies by strategy (equity, debt, balanced).
            </li>
            <li className="mt-1">
              <span className="font-semibold">Creating a Portfolio:</span> Based on research, managers decide what to buy, sell, or hold to meet investor goals.
            </li>
            <li className="mt-1">
              <span className="font-semibold">Review of Performance:</span> Continuous monitoring with disclosures on NAV, returns, and portfolio changes to investors/trustees.
            </li>
          </ol>
        </div>
        <div className="card p-6">
          <h3 className="heading-font text-xl">How does an AMC function?</h3>
          <p className="mt-2 text-[var(--muted)]">AMCs pool money from many investors and deploy it across diversified assets, benefiting from economies of scale. Returns are distributed among investors. Services may be charged via fixed fee or commission; fixed fees offer predictable costs.</p>
        </div>
      </section>

      <section className="mt-10 card p-6">
        <h2 className="heading-font text-2xl">Points to Consider Before Choosing an AMC</h2>
        <ul className="mt-3 grid gap-2 md:grid-cols-2 text-[var(--muted)]">
          <li>
            <span className="font-semibold">Reputation:</span> Review multi-year performance (5–10 years), annual reports, and compliance with SEBI/AMFI/RBI.
          </li>
          <li>
            <span className="font-semibold">Fund Manager’s Credibility:</span> Assess the manager’s track record managing similar assets/funds.
          </li>
          <li>
            <span className="font-semibold">Price and Value:</span> Consider fund pricing versus value creation and returns.
          </li>
          <li>
            <span className="font-semibold">Fees and Commission:</span> Fixed fees provide clarity; commissions vary with returns.
          </li>
        </ul>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="card p-6">
          <h3 className="heading-font text-xl">Bodies Governing AMC Operations</h3>
          <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
            <li><span className="font-semibold">SEBI:</span> Capital market regulator overseeing AMCs.</li>
            <li><span className="font-semibold">AMFI:</span> Industry body fostering transparency and ethics; AMCs must comply with AMFI norms.</li>
            <li><span className="font-semibold">RBI:</span> Governs sponsoring banks; oversight alongside SEBI and AMFI.</li>
          </ul>
        </div>
        <div className="card p-6">
          <h3 className="heading-font text-xl">Key Guidelines (SEBI/AMFI/RBI)</h3>
          <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
            <li>AMC Chairman cannot be a Mutual Fund Trustee.</li>
            <li>Key personnel must have clean records (no fraud/convictions).</li>
            <li>AMCs cannot act as Trustees.</li>
            <li>Minimum net worth: ₹10 crores.</li>
            <li>Disclose proprietary investments in offer documents.</li>
            <li>Quarterly compliance/activity reports to trustees.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10 card p-6">
        <h2 className="heading-font text-2xl">Reliability of AMCs vs Banks</h2>
        <p className="mt-2 text-[var(--muted)]">Mutual fund companies are regulated by RBI and the Ministry of Finance—just like banks. AMCs operate under trustee supervision with SEBI/AMFI governance, ensuring transparency, accountability, and investor protection.</p>
      </section>
    </div>
  )
}