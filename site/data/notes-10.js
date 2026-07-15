/* Notes: 10.1 – 10.3 */
window.NOTES = window.NOTES || [];
const N10 = [

{ id: "10.1.1", title: "Government macroeconomic policy objectives", tags: ["macroeconomic objectives", "policy objectives"], body: `
The standard objective set:
- **Price stability** — low, stable inflation (typically a ~2% target): protects money's functions, competitiveness and certainty.
- **Low unemployment / full employment** — uses resources, raises incomes, avoids social costs.
- **Balance of payments stability** — a sustainable current account; avoiding chronic deficits (external debt) or surpluses (forgone consumption).
- **Economic growth** — rising real GDP for higher material living standards.
- **Development** — broader progress: health, education, opportunity, structural transformation (not just GDP).
- **Sustainability** — growth compatible with the environment and future generations (9.2.6).
- **Redistribution of income and wealth** — acceptable equity via taxes, transfers and services.
[chain]
objectives conflict at least in the short run
growth vs inflation, growth vs environment, low unemployment vs price stability, redistribution vs incentives
governments must prioritise — the weighting is political
policy is judged against the *set*, not any single aim
[/chain]
` },

{ id: "10.2.1", title: "Internal and external value of money", tags: ["internal value of money", "external value of money", "purchasing power", "exchange rate"], body: `
[def]
**Internal value of money** — its domestic purchasing power: what a unit buys at home (inversely related to the price level).
**External value of money** — its price in terms of other currencies: the exchange rate.
[/def]
[chain]
domestic inflation erodes the internal value
home goods become dearer relative to foreign goods
exports fall, imports rise
demand for the currency falls, supply rises
under floating rates the currency depreciates — external value falls too
[/chain]
In the long run the two move together (purchasing power parity tendency); in the short run capital flows and speculation can break the link — a currency can strengthen despite high inflation if interest rates attract inflows. Under a fixed exchange rate, the adjustment forces instead show up as balance of payments pressure.
` },

{ id: "10.2.2", title: "Balance of payments and inflation", tags: ["balance of payments", "inflation", "competitiveness"], body: `
[chain]
inflation higher than trading partners'
exports less price-competitive, imports relatively cheaper
net exports fall
current account worsens
[/chain]
And causation runs the other way too:
[chain]
a current account **surplus** injects demand (X > M)
AD and possibly the money supply rise (under fixed rates the central bank buys foreign currency with new domestic money)
demand-pull and monetary pressure on prices
[/chain]
A depreciation intended to fix a deficit raises import prices → cost-push inflation, which can erode the competitiveness gain ("vicious circle"). Policy must therefore watch the internal (inflation) consequences of external adjustment and vice versa.
` },

{ id: "10.2.3", title: "Growth and inflation", tags: ["growth", "inflation", "overheating"], body: `
[chain]
AD-driven (actual) growth with shrinking spare capacity
bottlenecks in labour and materials
wages and prices bid up
demand-pull inflation accelerates as output nears potential
[/chain]
But the relationship depends on the *source* of growth:
[chain]
**potential** growth (LRAS shifts right)
capacity expands ahead of demand
output rises with *downward* pressure on prices
growth and low inflation coexist
[/chain]
Reverse channel: high inflation harms growth — uncertainty deters investment, menu/shoe-leather costs, distorted signals, and disinflation later requires a costly squeeze. Mild, stable inflation is generally considered growth-compatible; the conflict bites in overheating booms and in stagflation.
` },

{ id: "10.2.4", title: "Growth and the balance of payments", tags: ["growth", "balance of payments", "current account"], body: `
[chain]
domestic income grows
imports rise with income (marginal propensity to import)
if exports grow more slowly
current account deteriorates — growth "sucks in" imports
[/chain]
Whether conflict arises depends on the growth's composition:
- **Consumption-led growth** → strong import leakage → deficit widens.
- **Export-led growth** (or investment raising competitiveness) → current account improves *with* growth — the East Asian model.
Reverse channel: a persistent deficit may force deflationary policy (expenditure reduction) that sacrifices growth; a depreciation to fix it raises import costs. Constraint version: long-run growth may be limited to the rate consistent with balanced trade ("balance of payments constrained growth").
` },

{ id: "10.2.5", title: "Inflation and unemployment: the Phillips curve", tags: ["phillips curve", "expectations-augmented", "natural rate", "trade-off"], body: `
[def]
The **traditional Phillips curve** — an observed inverse relationship between unemployment and (wage) inflation: lower unemployment ↔ higher inflation.
[/def]
[chain]
AD rises
unemployment falls, labour market tightens
workers bid up wages, firms pass on costs
inflation rises — a menu of trade-offs for policy
[/chain]
The 1970s stagflation (high inflation *and* unemployment) broke the simple curve. Friedman/Phelps's **expectations-augmented Phillips curve**:
[chain]
government stimulates AD; inflation rises unexpectedly
real wages fall; firms hire; unemployment dips below the natural rate (A→B)
workers realise prices have risen; nominal wage demands catch up
real wages restored; employment returns to the natural rate — but at higher inflation (B→C)
each SRPC is fixed only for a given expected inflation rate
[/chain]
[diagram:phillips {"expectations":true} Short-run curves shift up with expected inflation; the long-run Phillips curve is vertical at the natural rate]
**Long-run implication**: no lasting trade-off — the LRPC is vertical at the natural rate; demand management buys only temporary employment gains at permanently higher inflation. Reducing unemployment durably requires supply-side policy (9.3.4); reducing inflation credibly minimises the transitional unemployment cost.
` },

{ id: "10.3.1", title: "Effectiveness of policies for different objectives", tags: ["fiscal policy", "monetary policy", "supply-side policy", "exchange rate policy", "trade policy", "laffer curve"], body: `
## Fiscal policy (G and T)
Direct, multiplied effect on AD; can target regions/groups; automatic stabilisers built in.
[eval]
- Time lags (recognition, implementation), political constraints, crowding out (deficits raise interest rates), rising public debt.
- **Laffer curve**: tax revenue first rises then falls as rates rise — beyond t*, higher rates shrink the base via disincentives and avoidance, so cutting very high rates could raise revenue.
[/eval]
[diagram:laffer {} The Laffer curve: revenue is maximised at t*; beyond it, rate rises lose revenue]
## Monetary policy (interest rates, money supply, QE)
Flexible, frequent adjustment; independent central banks give credibility; works via C, I, exchange rate and asset prices.
[eval]
- Long, variable lags; blunt (hits all borrowers); weak near zero rates (liquidity trap — "pushing on a string"); QE inflates asset prices and wealth inequality.
[/eval]
## Supply-side policy
**Market-based** — tax cuts, deregulation, privatisation, labour-market flexibility, competition. **Interventionist** — education/training, infrastructure, R&D support, industrial policy.
Raises potential output → helps growth, inflation, unemployment and trade simultaneously (no demand-side trade-off).
[eval]
- Slow (years–decades), expensive, uncertain returns; market-based variants can worsen inequality; no help against a demand deficiency.
[/eval]
## Exchange rate policy
Depreciation/devaluation boosts net exports (if Marshall–Lerner holds, 11.2.5) aiding growth, employment and the current account — but imports cost more (inflation).
Appreciation disciplines inflation at the cost of competitiveness.
[eval]
- Retaliation risk; J-curve delay; a *managed* rate requires reserves and consistent monetary policy.
[/eval]
## International trade policy
Tariffs/quotas protect jobs and the current account short-term.
[eval]
- Welfare losses (11.6.3 logic), higher input and consumer prices (cost-push), retaliation shrinking exports, and complacent protected industries.
[/eval]
**Matching matters:** demand-side tools for demand problems, supply-side for capacity/structural problems; most objectives need a policy *mix*.
` },

{ id: "10.3.2", title: "Problems and conflicts arising from policy outcomes", tags: ["policy conflicts", "trade-offs"], body: `
Classic conflicts when a policy hits one target and wounds another:
- **Expansionary policy** (growth, jobs) → demand-pull inflation + import surge (current account worsens) + possibly unsustainable resource use.
- **Disinflation** (tight money/fiscal) → recession, unemployment (short-run Phillips trade-off), investment falls harming future growth.
- **Depreciation** for the current account → imported inflation, undoing the gain.
- **Redistribution** (higher taxes/transfers) → possible incentive/efficiency costs vs growth objective.
- **Growth vs sustainability** — output today vs environment tomorrow.
[chain]
one instrument cannot hit two targets (Tinbergen's rule of thumb)
each objective needs its own instrument
short-run conflicts are sharpest; supply-side improvements relax several constraints at once in the long run
governments end up choosing weights — a political, not purely economic, decision
[/chain]
Internal vs external balance is the classic dilemma: policies restoring external balance (deflation, devaluation) often break internal balance (employment, prices).
` },

{ id: "10.3.3", title: "Government failure in macroeconomic policies", tags: ["government failure", "macro policy failure"], body: `
[def]
Macroeconomic **government failure** — macro intervention that reduces welfare or destabilises the economy rather than improving it.
[/def]
Sources:
- **Information problems** — output gaps, the natural rate and multipliers are estimated with error; data are revised after decisions.
- **Time lags** — recognition, decision, implementation, effect; stimulus can arrive in the boom, amplifying the cycle (pro-cyclical "stop-go" policy).
- **Political incentives** — pre-election booms (political business cycle), deficit bias, short horizons vs long-run reform.
- **Expectations and credibility** — announced policies fail if not believed; time-inconsistency pushes inflation up unless commitment devices (independent central banks, fiscal rules) exist.
- **Unintended consequences** — QE inflating asset bubbles, prolonged low rates misallocating capital, moral hazard from bailouts.
[chain]
policy operates on estimates, with lags, under political pressure
outcomes can overshoot or misfire
sometimes the intervention leaves the economy worse than benign neglect would have
case for rules, independence and automatic stabilisers over fine-tuning discretion
[/chain]
` }

];
N10.forEach(n => NOTES.push(n));
