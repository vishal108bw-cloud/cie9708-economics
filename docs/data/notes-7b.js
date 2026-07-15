/* Notes: 7.5 – 7.8 */
window.NOTES = window.NOTES || [];
const N7B = [

{ id: "7.5.1", title: "Short-run production: fixed and variable factors, TP/AP/MP, diminishing returns", tags: ["short run production", "marginal product", "diminishing returns", "law of variable proportions"], body: `
[def]
**Short run** — at least one factor of production is fixed (usually capital). **Long run** — all factors variable.
**Total product (TP)** — total output. **Average product (AP)** = TP ÷ units of the variable factor. **Marginal product (MP)** = ΔTP from one more unit of the variable factor.
[/def]
[chain]
**law of diminishing returns** (law of variable proportions) — in the short run
successive units of a variable factor added to a fixed factor
firms may initially get increasing returns — better utilisation of the fixed factor and specialisation of labour
beyond a certain point the fixed factor becomes a constraint
coordination becomes more difficult
the marginal product of the variable factor eventually declines
[/chain]
[diagram:productCurves {} MP rises then falls; MP cuts AP at AP's maximum]
MP cuts AP at AP's peak: while MP > AP the average is pulled up; once MP < AP it is pulled down.
` },

{ id: "7.5.2", title: "Short-run costs: FC, VC, TC, AC, MC and curve shapes", tags: ["fixed cost", "variable cost", "marginal cost", "average cost", "cost curves"], body: `
[def]
**Fixed costs (FC)** — do not vary with output (rent, insurance). **Variable costs (VC)** — vary with output (materials, wages).
TC = TFC + TVC · AC (ATC) = TC/Q = AFC + AVC · **MC = ΔTC/ΔQ**.
[/def]
[chain]
MC = price of extra factor ÷ its marginal product
MC inversely related to MP
MP first rises then falls (diminishing returns)
so MC first falls then rises — U-shaped MC curve
[/chain]
AC is U-shaped for two reasons: AFC falls continuously as fixed costs spread over more units, while AVC eventually rises as diminishing returns bite. MC cuts both AVC and AC at their minimum points (same averaging logic as MP/AP).
[diagram:src {"avc":true} Short-run cost family: MC cuts AVC and AC at their minima; AFC declines throughout]
` },

{ id: "7.5.3", title: "Long-run production: no fixed factors, returns to scale", tags: ["long run production", "returns to scale"], body: `
In the long run **all factors are variable** — the firm can change its entire scale of operations, so there is no law of diminishing returns (that is a short-run, fixed-factor result). The relevant concept is **returns to scale**: what happens to output when *all* inputs change in the same proportion.
- **Increasing returns to scale** — output rises more than proportionately (doubling inputs more than doubles output).
- **Constant returns to scale** — output rises proportionately.
- **Decreasing returns to scale** — output rises less than proportionately.
Returns to scale are the production-side counterpart of economies and diseconomies of scale on the cost side (7.5.5–7.5.7).
` },

{ id: "7.5.4", title: "Long-run costs: LRAC shape and minimum efficient scale", tags: ["LRAC", "minimum efficient scale", "MES", "envelope"], body: `
The **long-run average cost (LRAC) curve** shows the lowest attainable average cost at each output when the firm can vary all factors. It is the *envelope* of the short-run AC curves — each SRAC corresponds to one plant size.
[chain]
small scale: economies of scale available
LRAC falls as output expands
economies eventually exhausted → flat section
beyond some scale, diseconomies set in
LRAC rises — hence the U (or L) shape
[/chain]
[def]
**Minimum efficient scale (MES)** — the lowest output at which LRAC reaches its minimum. Beyond MES no further cost advantage comes from growing.
[/def]
[diagram:lrac {"envelope":true} LRAC as the envelope of SRAC curves; MES where LRAC first reaches its minimum]
MES matters for market structure: a high MES relative to market demand means few firms can operate efficiently → natural tendency to oligopoly or natural monopoly.
` },

{ id: "7.5.5", title: "Economies of scale and decreasing average costs", tags: ["economies of scale", "average cost"], body: `
[def]
**Economies of scale** — reductions in long-run average cost that result from an increase in the scale of production.
[/def]
[chain]
firm expands all factors
output rises more than proportionately to inputs (increasing returns to scale)
cost per unit falls even at constant factor prices
downward-sloping section of the LRAC curve
[/chain]
The two statements — "the firm enjoys economies of scale" and "LRAC is falling as output rises" — are the same fact seen from the production and cost sides. Once economies are exhausted, LRAC flattens; diseconomies make it rise.
` },

{ id: "7.5.6", title: "Internal and external economies of scale", tags: ["internal economies", "external economies"], body: `
[def]
**Internal economies** — falling LRAC due to the *firm's own* growth. **External economies** — falling costs for *all firms* due to growth of the industry or region (the whole LRAC shifts down).
[/def]
Internal economies:
- **Technical** — larger, more efficient machines; container principle; better division of labour.
- **Purchasing** — bulk-buying discounts on materials and equipment.
- **Financial** — cheaper borrowing; access to capital markets.
- **Managerial** — specialist managers spread over large output.
- **Marketing** — advertising costs spread over more units.
- **Risk-bearing** — diversified products and markets.
External economies:
- pool of skilled labour develops locally; specialist suppliers emerge; shared infrastructure and research; reputation of an industrial cluster.
` },

{ id: "7.5.7", title: "Internal and external diseconomies of scale", tags: ["diseconomies of scale"], body: `
[def]
**Diseconomies of scale** — rising long-run average cost as scale increases beyond some point.
[/def]
Internal diseconomies (the rising section of the firm's LRAC):
[chain]
firm becomes very large
communication chains lengthen; decisions slow
coordination and control become more difficult
worker morale and motivation weaken in an impersonal organisation
unit costs rise
[/chain]
External diseconomies (industry growth raises all firms' costs): congestion in the region, local labour shortages bidding up wages, rising land/rent prices, strained infrastructure.
` },

{ id: "7.5.8", title: "Revenue: total, average and marginal", tags: ["total revenue", "average revenue", "marginal revenue"], body: `
[def]
**TR = P × Q** · **AR = TR ÷ Q = price** (when all units sell at one price) · **MR = ΔTR/ΔQ**, the revenue from selling one more unit.
[/def]
Two benchmark cases:
- **Price taker** (perfect competition): P constant → AR = MR = P, a horizontal line; TR is a straight ray.
- **Price maker** (downward-sloping demand): to sell more, price must fall on *all* units → MR < AR, and for a straight-line AR the MR line has twice the slope, hitting zero where TR peaks.
[diagram:revenue {} Downward-sloping AR with MR below it; TR peaks where MR = 0 (PED = −1)]
` },

{ id: "7.5.9", title: "Normal, subnormal and supernormal profit", tags: ["normal profit", "supernormal profit", "subnormal profit"], body: `
[def]
**Normal profit** — the minimum return needed to keep the entrepreneur/capital in this activity; it is the opportunity cost of enterprise and is counted *inside* average cost.
**Supernormal (abnormal/excess) profit** — any profit above normal: AR > AC.
**Subnormal profit (loss)** — less than normal profit: AR < AC.
[/def]
[chain]
economists count all opportunity costs in "cost"
so zero *economic* profit (AR = AC) still pays the owner enough to stay
supernormal profit attracts entry (where possible)
subnormal profit drives exit in the long run
[/chain]
This is the engine of long-run adjustment in competitive markets (7.6.4).
` },

{ id: "7.5.10", title: "Calculating supernormal and subnormal profit", tags: ["profit calculation"], body: `
[chain]
profit per unit = AR − AC at the chosen output
total profit = (AR − AC) × Q
AR > AC → supernormal profit (rectangle above AC on the diagram)
AR < AC → subnormal profit / loss
[/chain]
Worked example: a profit-maximising firm produces where MC = MR, say Q = 500. If price (AR) there is $12 and AC is $9, supernormal profit = (12 − 9) × 500 = **$1500**. If AC were $14, the firm makes a loss of $1000 — whether it continues in the short run depends on covering AVC (shutdown rule, 7.6.4).
` },

{ id: "7.6.1", title: "Perfect and imperfect competition: the spectrum of market structures", tags: ["market structures", "perfect competition", "monopoly", "monopolistic competition", "oligopoly", "natural monopoly"], body: `
[def]
**Perfect competition** — many buyers/sellers, homogeneous product, perfect information, free entry/exit; firms are price takers.
**Monopolistic competition** — many firms, differentiated products, easy entry.
**Oligopoly** — few large interdependent firms; entry barriers; may compete or collude.
**Monopoly** — a single seller (pure) or dominant firm; high barriers.
**Natural monopoly** — economies of scale so large relative to demand that one firm can supply the market at lowest cost (utilities, rail track).
[/def]
Structures form a spectrum from perfect competition to pure monopoly; market power (ability to set price above MC) rises along it. Perfect competition and (usually) monopoly are benchmarks — most real markets sit between.
[diagram:naturalMonopoly {} Natural monopoly: AC falls over the whole market range, so one firm supplies at lowest cost — MC pricing would force a loss]
` },

{ id: "7.6.2", title: "Market structure characteristics", tags: ["number of sellers", "product differentiation", "entry barriers", "information"], body: `
Structures are classified by four features:
| Feature | Perfect comp. | Monop. comp. | Oligopoly | Monopoly |
| Sellers | very many | many | few dominant | one |
| Product | homogeneous | differentiated | either | unique, no close substitutes |
| Entry | free | easy | barriers | blocked |
| Information | perfect | good | imperfect | imperfect |
[chain]
these features determine the demand curve facing the firm
homogeneous product + many rivals → perfectly elastic demand (price taker)
differentiation or fewness → downward-sloping firm demand (price maker)
degree of entry freedom determines whether supernormal profit survives into the long run
[/chain]
` },

{ id: "7.6.3", title: "Barriers to entry and exit", tags: ["barriers to entry", "legal barriers", "cost barriers"], body: `
[def]
**Barriers to entry** — obstacles preventing new firms entering a market; **barriers to exit** (sunk costs) deter entry too, since entrants risk unrecoverable losses.
[/def]
- **Legal barriers** — patents, licences, franchises, state monopoly, tariffs.
- **Market barriers** — brand loyalty built by advertising, product proliferation, control of outlets/distribution.
- **Cost barriers** — economies of scale enjoyed by incumbents (entrants face higher AC), high capital requirements, sunk costs, limit/predatory pricing (7.8.4).
- **Physical barriers** — control of a key raw material or site.
[chain]
higher barriers
weaker threat of entry
supernormal profits persist in the long run
less pressure toward efficiency
[/chain]
` },

{ id: "7.6.4", title: "Performance of firms in different market structures", tags: ["perfect competition equilibrium", "monopoly equilibrium", "shutdown", "supply curve", "x-inefficiency", "contestable markets", "collusion", "prisoner's dilemma", "kinked demand"], body: `
All profit-maximising firms produce where **MC = MR**; structures differ in the revenue curves and in what entry does to profit.
## Perfect competition
[diagram:pc {"profit":"super"} Short run: P > AC at q* → supernormal profit]
[chain]
short-run supernormal profit
free entry attracts new firms
market supply rises, price falls
until AR = min AC
long run: normal profit only, P = MC = min AC
[/chain]
[diagram:pc {"profit":"normal"} Long run: P = MR = MC = min AC — allocatively and productively efficient]
**Shutdown**: in the short run a firm continues while **AR ≥ AVC** (revenue covers variable costs and contributes to fixed costs); shuts if P < min AVC. Long-run shutdown price = min AC. Hence the firm's **supply curve** is its MC curve above min AVC (short run) / min AC (long run).
## Monopoly
[diagram:monopoly {"profit":true,"dwl":true} Monopoly: Qm where MC = MR, price Pm off the demand curve; profit rectangle and deadweight loss triangle]
Output lower and price higher than the competitive outcome; P > MC → allocative inefficiency and DWL; not at min AC → productive inefficiency; barriers let supernormal profit persist. Possible offsets: economies of scale (a large monopolist may still have lower costs), and dynamic efficiency funded by profit.
## Monopolistic competition
[diagram:monopComp {"run":"short"} Short run: differentiation gives a downward-sloping AR → supernormal profit possible]
[diagram:monopComp {"run":"long"} Long run: entry shifts AR left until tangent to AC — normal profit, excess capacity]
Long run: normal profit only, but P > MC and output below min AC (excess capacity) — some inefficiency is the price of variety.
## Oligopoly
Interdependence: each firm's best move depends on rivals' reactions. Two models:
[diagram:kinked {} Kinked demand: rivals match price cuts but not rises → price rigidity; MC shifts within the MR gap leave price unchanged]
**Collusion and the Prisoner's Dilemma** — a two-player pay-off matrix shows why cartels are unstable:
| (A payoff, B payoff) | B: collude | B: cheat |
| A: collude | 10, 10 | 2, 15 |
| A: cheat | 15, 2 | 5, 5 |
[chain]
each firm's dominant strategy is to cheat, whatever the rival does
both cheat → (5, 5), worse than joint collusion (10, 10)
so cartels need enforcement/repetition to hold together
[/chain]
## Efficiency and X-inefficiency
**X-inefficiency** — costs above the minimum attainable (organisational slack) because competitive pressure is absent; typical of protected monopolies. Competitive markets punish it with exit.
## Contestable markets
[def]
A **contestable market** has free entry and costless exit (no sunk costs) — the *threat* of hit-and-run entry disciplines incumbents even if few firms operate.
[/def]
Implications: even a monopolist prices near AC (normal profit), keeps costs down, and efficiency improves without actual competition. The degree of contestability, not the number of firms, drives performance.
## Price and non-price competition
Where price wars are dangerous (oligopoly), firms compete via branding, advertising, quality, after-sales service, loyalty schemes — shifting demand right and making it less elastic instead of cutting price.
` },

{ id: "7.6.5", title: "Concentration ratio", tags: ["concentration ratio"], body: `
[def]
The **n-firm concentration ratio** — the combined market share of the n largest firms in an industry: CRn = (sales of top n ÷ total market sales) × 100.
[/def]
Example: top four firms sell 30%, 20%, 15% and 10% → CR4 = 75%, a concentrated oligopoly. A CR close to 100% with n small indicates monopoly power; a low CR suggests competitive structure.
[eval]
- Sensitive to market definition (national vs local, product boundaries).
- Ignores distribution *within* the top n and the threat of entry/imports — a highly contestable market can be concentrated yet behave competitively.
[/eval]
` },

{ id: "7.7.1", title: "Reasons for different sizes of firms", tags: ["size of firms", "small firms"], body: `
Why do small firms survive alongside giants?
- **Market size** — niche, local or personalised markets are too small for scale production (repairs, specialist services).
- **Nature of the product** — personal services can't be mass-produced; variety matters more than cost.
- **Low MES** — where economies of scale are exhausted quickly, small firms are no cost disadvantage.
- **Owner preference** — control, lifestyle, avoiding managerial diseconomies; profit satisficing rather than growth.
- **Access to finance** — small firms may be unable to fund expansion.
- **Flexibility** — small firms adapt faster; new entrants start small.
Large firms exist where MES is high, capital requirements are large, and branding/scale confer advantages. An industry's size distribution reflects the balance of these forces.
` },

{ id: "7.7.2", title: "Internal growth: organic growth and diversification", tags: ["internal growth", "organic growth", "diversification"], body: `
[def]
**Internal (organic) growth** — expansion using the firm's own resources: building capacity, opening outlets, developing products — rather than acquiring other firms.
[/def]
[chain]
retained profit reinvested
capacity and sales expand
economies of scale gradually realised
lower risk than takeovers, culture preserved
but slower — rivals may grow faster by merger
[/chain]
**Diversification** — extending into new products or markets (still internal if self-built). Spreads risk across markets, smooths seasonal/cyclical revenue, but may stretch management beyond its expertise.
` },

{ id: "7.7.3", title: "External growth: integration — mergers and takeovers", tags: ["integration", "merger", "takeover", "horizontal", "vertical", "conglomerate"], body: `
[def]
**External growth** — expansion by combining with other firms: a **merger** (mutual agreement) or **takeover** (acquiring control).
[/def]
Methods of integration:
- **Horizontal** — same industry, same stage (two car makers): market share and scale economies rise quickly; potential monopoly concern.
- **Vertical backwards** — toward suppliers (car maker buys parts firm): secures inputs, captures supplier margin, can deny rivals inputs.
- **Vertical forwards** — toward the market (buys dealership chain): secures outlets, control of distribution/retail price.
- **Conglomerate** — unrelated industries: risk-spreading, use of spare cash/management.
Reasons: economies of scale, market power, synergy ("2+2=5"), risk diversification, speed (instant capacity/brands), defensive (absorb a rival).
Consequences:
[eval]
- Scale economies vs **managerial diseconomies** and culture clash — many mergers fail to deliver projected gains.
- Consumers may gain lower costs/prices — or face higher prices from increased market power; regulators may block or unwind mergers.
- Job losses from removing duplication; possible loss of choice.
[/eval]
` },

{ id: "7.7.4", title: "Cartels", tags: ["cartel", "collusion"], body: `
[def]
A **cartel** — a formal agreement among firms to restrict output, fix prices or share markets, acting jointly like a monopolist.
[/def]
Conditions for an effective cartel:
- few firms, high concentration; similar costs and products
- inelastic market demand (raising price raises revenue)
- output easily monitored; credible punishment for cheating
- high entry barriers so outsiders can't undercut
- stable demand; legal tolerance (most jurisdictions ban cartels)
Consequences:
[chain]
agreed output cut
price rises above competitive level
members' profits rise
consumers pay more, consume less — allocative inefficiency and DWL
each member is tempted to cheat by selling extra at the high price (Prisoner's Dilemma)
cartels tend to break down without enforcement
[/chain]
` },

{ id: "7.7.5", title: "Principal–agent problem", tags: ["principal agent", "divorce of ownership and control"], body: `
[def]
The **principal–agent problem** — the divorce of ownership from control: shareholders (principals) hire managers (agents) whose objectives and information differ from theirs.
[/def]
[chain]
shareholders want maximum profit / share value
managers may prefer size, salary, status, an easy life
shareholders cannot perfectly observe managerial effort (asymmetric information)
managers pursue their own objectives — sales/revenue maximisation, satisficing (7.8.2)
outcome deviates from profit maximisation
[/chain]
Responses: performance-related pay, share options aligning incentives, monitoring by boards and large investors, and the threat of takeover if the share price underperforms.
` },

{ id: "7.8.1", title: "Profit maximisation", tags: ["profit maximisation", "MC=MR"], body: `
[def]
The traditional assumption: firms choose output (and hence price) to maximise total profit, where **MC = MR** (with MC cutting MR from below).
[/def]
[chain]
if MR > MC, one more unit adds more to revenue than cost — expand
if MR < MC, the last unit loses money — contract
profit is maximised where MC = MR
[/chain]
Why assume it? Survival pressure (unprofitable firms exit), shareholder demands, and it gives sharp predictions. But real firms may lack the marginal data to fine-tune, and managerial objectives can override (7.7.5, 7.8.2).
` },

{ id: "7.8.2", title: "Other objectives: survival, satisficing, sales and revenue maximisation", tags: ["sales maximisation", "revenue maximisation", "satisficing", "survival"], body: `
| Objective | Rule | When/why |
| Profit maximisation | MC = MR | traditional benchmark |
| Revenue maximisation | MR = 0 | managers rewarded on turnover |
| Sales (output) maximisation | AC = AR (break-even) | growth, market share, deter entry |
| Survival | AR ≥ AVC (short run), AR ≥ AC (long run) | recessions, new entrants |
| Profit satisficing | acceptable profit, between sales max and profit max | principal–agent compromise |
[chain]
revenue max output > profit max output (MR = 0 lies right of MC = MR)
sales max output larger still (expand until profit exhausted)
so a switch away from profit maximisation → higher output, lower price
[/chain]
Satisficing (Simon): managers aim for a *satisfactory* profit that keeps shareholders quiet, then pursue other goals — realistic under asymmetric information.
` },

{ id: "7.8.3", title: "Price discrimination: first, second and third degree", tags: ["price discrimination", "third degree"], body: `
[def]
**Price discrimination** — charging different prices for the same product, for reasons not related to cost differences.
- **First degree** — each unit sold at the buyer's maximum willingness to pay (entire consumer surplus captured).
- **Second degree** — price varies by *quantity* purchased (block pricing, bulk discounts).
- **Third degree** — the market is split into groups with different PEDs, each charged its own price (peak/off-peak, student/adult).
[/def]
Conditions for effectiveness:
- the firm has price-setting power
- sub-markets separable, no resale (arbitrage) between them
- different price elasticities of demand across groups
[diagram:priceDisc {} Third degree: allocate output so MR is equal in each sub-market and equal to MC — the inelastic group pays more]
Consequences:
[eval]
- Producer surplus rises at the expense of consumer surplus; profits fund investment or persist as monopoly rent.
- Output can be *higher* than single-price monopoly — groups priced out before may now be served (allocative gain).
- Cross-subsidy can keep socially valuable services running (rail off-peak); but "fairness" concerns where captive consumers pay more.
[/eval]
` },

{ id: "7.8.4", title: "Other pricing policies: limit, predatory, price leadership", tags: ["limit pricing", "predatory pricing", "price leadership"], body: `
[def]
**Limit pricing** — an incumbent sets price *below* the profit-maximising level, low enough that entry is unprofitable for newcomers — sacrificing some profit to keep the market to itself.
**Predatory pricing** — price set below cost (often below AVC) to force an existing rival out, then raised once the rival exits; generally illegal.
**Price leadership** — in oligopoly, one firm (dominant or barometric) sets price and others follow — tacit collusion without explicit agreement.
[/def]
[chain]
limit pricing: deterrence *before* entry — a standing barrier
predatory pricing: elimination *after* entry — short-run losses as an investment in future monopoly
price leadership: avoids price wars while staying inside competition law
[/chain]
All three show oligopolists' strategic use of price, in contrast to the passive price-taking of perfect competition.
` },

{ id: "7.8.5", title: "PED and a firm's revenue: normal and kinked demand curves", tags: ["price elasticity", "revenue", "kinked demand curve"], body: `
On a straight downward-sloping demand curve PED varies along its length:
[chain]
upper half: demand elastic (|PED| > 1)
price cut → revenue rises
midpoint: PED = −1, TR at maximum, MR = 0
lower half: inelastic — price cut → revenue falls
[/chain]
[diagram:revenue {} PED falls moving down the demand curve; TR peaks where MR = 0]
So a firm should never knowingly operate on the inelastic section (it could raise price, sell less, and increase both revenue and profit).
**Kinked demand** (oligopoly): rivals match price cuts (demand inelastic below current price) but ignore rises (elastic above), producing a kink at the current price and a vertical gap in MR — price rigidity: modest cost changes leave the profit-maximising price unchanged.
[diagram:kinked {} Kinked demand curve: elastic above the kink, inelastic below]
` }

];
N7B.forEach(n => NOTES.push(n));
