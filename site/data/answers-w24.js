/* Model answers — 9708/41, /42, /43 Oct/Nov 2024 */
window.ANSWERS = window.ANSWERS || {};
Object.assign(window.ANSWERS, {

"w24a-q1": `
## (a) Natural resources and potential growth [4]
Natural resource development **increases Ghana's potential growth**: the quantity of usable factors of production rises, so the maximum output the economy can produce increases — the PPC (or LRAS) shifts outward.
[diagram:ppc {"shift":"out"} New oil resources shift Ghana's PPC outward — potential growth]
## (b) Employment via the multiplier [4]
[def]
The **multiplier** — the total increase in national income resulting from an increase in injections into the circular flow, a multiple of the initial injection.
[/def]
[app]
Oil extraction creates new jobs and incomes (the injection). Those incomes are spent on domestic goods and services — the article notes spending on both domestic and imported goods — creating revenue and therefore jobs in other sectors; that new income is spent again, and the rounds continue, each smaller (leakages to saving, tax, imports).
[/app]
## (c) 'Dutch disease' and Fig 1.1 [4]
[def]
**Dutch disease** — named from the Netherlands' natural-gas exports: resource exports cause the exchange rate to rise, making other (manufactured/agricultural) exports more expensive abroad, so those sectors' output and exports decline.
[/def]
[app]
Ghana's oil exports caused dollar inflows appreciating the cedi. Fig 1.1 supports the claim to a fair extent: agricultural raw materials and food fell as a share of exports between 2011 and 2018 (manufactured exports also fell — from roughly a quarter to under 10%) while fuel exports' share rose. Caveat: shares, not levels — other sectors may have grown absolutely while shrinking relatively.
[/app]
## (d) Oil extraction and Ghana's standard of living [8]
[def]
Standard of living = material and non-material wellbeing.
[/def]
[app]
**For improvement:** new jobs in oil and related sectors with higher incomes; GNI per capita (PPP) more than doubled — $2478 (2007) to $5484 (2019); HDI rose 0.55 → 0.61, covering education and health; tax revenue funded transfer payments, roads, health facilities, water; a wider range of goods available.
**Against/qualifications:** crowding out of agriculture and manufacturing (workers drawn to mining; house/land/local prices up — cost of living rose); no data on **income distribution** — oil gains may be concentrated (and the article warns of corruption and conflict over revenues); pollution from oil extraction typically significant; Fig 1.1 shows percentages only, so sectoral employment changes cannot be verified; nothing on working hours or leisure.
[/app]
[verdict]
The measured indicators (GNI, HDI) point to a substantially improved standard of living, and the article's account of jobs and public spending supports that — but the data are not definitive on distribution, environment or displaced sectors.
[/verdict]
`,

"w24a-q2": `
[def]
A **negative externality** — a cost from production or consumption falling on third parties, unpriced by the market. Result: MSC > MPC (or MSB < MPB), over-production and under-pricing — output beyond the allocatively efficient point where MSB = MSC.
[/def]
[diagram:externality {"type":"negProd"} Over-production at Qm: units beyond Q* cost society more than they benefit it — a DWL]
## Policy 1: indirect (Pigouvian) taxation
[chain]
tax per unit set ≈ MEC
producers' private costs rise: MPC shifts up to (or toward) MSC
price rises, output contracts to Q*
the externality is internalised — DWL eliminated
**allocative efficiency achieved**: MSB = MSC at the new equilibrium
[/chain]
[diagram:tax {} The tax raises supply costs; output falls toward the social optimum]
## Policy 2: tradable pollution permits
[chain]
government caps total emissions at the socially optimal level
permits issued/auctioned up to the cap and traded
permit price becomes a cost of polluting — enters firms' MPC like a tax
abatement is done by whoever can do it cheapest
quantity certainty: the cap *is* the target, so allocative efficiency in the externality market
[/chain]
## Evaluation: do they *improve allocative efficiency*, and how far?
[eval]
- **Information failure is the binding constraint**: the extent of the externality is not accurately known, so the tax rate or the cap may be wrong — efficiency is improved, not attained; over-taxation could even push output below Q*.
- **PED**: with inelastic demand a tax changes quantity little (partial improvement only), though it still raises revenue that can fund mitigation.
- **Costs of implementation**: monitoring emissions, administering permits, collecting taxes — these resource costs offset part of the welfare gain.
- **Distribution**: indirect taxes are regressive; permit grandfathering hands windfalls to incumbents. Local employment may fall in taxed/capped industries.
- Permits beat taxes when quantity certainty matters (climate thresholds); taxes beat permits when price certainty matters for investment.
[/eval]
[verdict]
Both policies act directly on the wedge between private and social cost, so both genuinely improve allocative efficiency — permits with quantity precision, taxes with administrative simplicity and revenue. Neither achieves textbook efficiency because MEC is unmeasurable; the realistic claim is "closer to Q*", which both deliver when reasonably calibrated.
[/verdict]
`,

"w24a-q3": `
[def]
**Profit maximisation**: output where MC = MR. **Sales (output) maximisation**: the largest output consistent with break-even, AC = AR. The **principal–agent problem**: shareholders (principals) want profit; managers (agents), imperfectly monitored, may prefer size, salary and status — sales maximisation serves the agents.
[/def]
## Consequences for price and output
[chain]
profit maximisation: Q at MC = MR, price high on the demand curve
switch to sales maximisation: expand output until AC = AR
output **rises substantially**; price **falls** along the demand curve
supernormal profit falls to zero (normal profit only)
[/chain]
[diagram:monopoly {"profit":true} Profit-maximising benchmark: high price, restricted output]
[diagram:revenue {} Moving down the demand curve: larger output means lower price; at sales max, profit is exhausted]
## Evaluation of the consequences
[eval]
- **Consumers gain**: lower price, more output — producer surplus is transferred to consumers, arguably greater equality; the outcome moves *toward* (but not exactly to) allocative efficiency.
- **Shareholders lose** the forgone profit — dividends and retained earnings fall; the share price may drop, inviting takeover — a market discipline that can reverse the policy.
- **Dynamic efficiency risk**: zero supernormal profit leaves nothing for R&D and investment — long-run consumers may lose what short-run consumers gain.
- **Misallocation across firms**: resources are drawn into the sales-maximising firm's product beyond the level justified by relative valuations — a reduction in economy-wide allocative efficiency even as its own price falls.
- In practice firms **profit-satisfice** between the two: enough profit to placate principals, extra scale for the agents — price and output land between the extremes.
[/eval]
[verdict]
The switch cuts price and raises output — good for consumers now, costly for shareholders, and ambiguous for welfare over time once investment effects count. The principal–agent origin matters: since the choice reflects governance failure rather than strategy, incentive contracts or takeover pressure tend to pull the firm back toward profit orientation.
[/verdict]
`,

"w24a-q4": `
[def]
**Inflation** — a sustained rise in the general price level. When it is high and persistent, workers and consumers stop being surprised by it: **expectations adapt**, and wage claims and price setting build the expected rate in — the wage/cost spiral.
[/def]
## Analysis: expectations and the Phillips curve
[chain]
expansionary fiscal policy raises AD
unemployment falls below the natural rate; inflation rises (movement along SRPC)
workers realise real wages fell; negotiate higher nominal wages
SRPC **shifts up** — same unemployment now comes with higher inflation
employment returns to the natural rate; only inflation has changed
[/chain]
[diagram:phillips {"expectations":true} Expectations-augmented Phillips curve: A→B→C; the long-run curve is vertical at the natural rate]
## Consequences for fiscal policy
[chain]
the unemployment gain from fiscal expansion becomes **temporary**
each attempt requires accelerating inflation
expansionary fiscal policy loses its power to reduce unemployment durably
worse: persistent deficits themselves feed expectations of future inflation
fiscal policy is left with a stabilisation role, not an unemployment target below the natural rate
[/chain]
The Keynesian qualification: if AS is relatively elastic (spare capacity, anchored expectations), fiscal expansion still raises output with limited inflation — the vertical-LRPC result binds mainly near capacity and when credibility is lost.
[eval]
- The Phillips relationship itself is unstable: the 1970s had high inflation *and* high unemployment; the 2000s low of both — globalisation and MNC supply chains mean labour supply is no longer bounded nationally, and de-unionisation weakened the wage-inflation link.
- Policy implications: aim fiscal policy at the *supply side* (capacity-raising spending) and leave inflation control to a credible monetary anchor; use fiscal restraint to avoid validating expectations.
- Disinflation cost: once expectations are high, squeezing them out needs a sustained negative demand gap — the "sacrifice ratio" — or a credibility shock.
[/eval]
[verdict]
Changing expectations strip fiscal policy of any lasting unemployment dividend and raise the inflationary price of every stimulus. The consequence is a re-assignment: fiscal policy for supply-side capacity and short-run stabilisation with spare capacity; credibility-anchored monetary policy for inflation; supply-side reform for the natural rate itself.
[/verdict]
`,

"w24a-q5": `
[def]
A **free trade area** — members abolish tariffs and quotas on each other's goods while keeping independent external trade policies (with rules of origin to prevent trans-shipment). A **tariff** — a tax on imports raising their domestic price.
[/def]
## Benefits of membership
[chain]
internal tariffs removed
import prices fall for members' goods
consumer surplus rises; allocative efficiency improves
specialisation by comparative advantage; access to a larger market
economies of scale → productive efficiency gains
cheaper imported inputs cut domestic costs → export competitiveness improves
[/chain]
[diagram:tariff {} Removing a tariff reverses these losses: consumer surplus expands by the two triangles plus rectangle areas]
Macro effects: if (X−M) rises, AD increases; net employment gains raise consumption with multiplier effects.
## Why "always beneficial" fails
[eval]
- **Elasticities**: with inelastic PED/PES, or strong home-good preference, quantity responses to tariff removal are small — benefits minimal.
- **Structural unemployment**: demand shifts from previously protected domestic goods to partner imports; displaced workers may lack mobility.
- **Trade diversion**: FTA preferences can shift imports from cheaper world producers to dearer partners — a welfare loss.
- **Pollution export**: barrier removal can relocate dirty production to laxer members.
- Rules-of-origin compliance is a real cost, especially for small firms.
- Whether (X−M) improves depends on marginal propensities to import/export — a member can end up with a worse trade balance and negative AD effects.
[/eval]
[verdict]
Membership is beneficial on balance for most countries most of the time — the consumer-surplus, scale and competitiveness gains are first-order. But "always" fails: a country whose industries are uncompetitive against partners, whose trade is diverted from cheaper outsiders, or whose displaced workers cannot move, can lose. Net benefit is an empirical question of elasticities, competitiveness and adjustment capacity.
[/verdict]
`,

"w24b-q1": `
## (a) Relationship in Fig 1.1 + reason [2]
[app]
**Direct/positive relationship**: industries with higher unfilled-vacancy rates have higher migrant shares of employment. Reason: the US uses immigrants to fill labour shortages — migrants are drawn to occupations with the most vacancies (or: high-vacancy jobs are "starter" jobs taken while seeking better).
[/app]
## (b) PPC effects of migration prevention + retirements [4]
[diagram:ppc {"shift":"out"} PPC framework (here showing an outward shift; the retirement effect is the reverse — inward)]
- **Prevention of migration** stops the labour force *growing* as expected: the PPC does **not shift out** as it would have (≈2m workers below trend) — potential output is lower than its counterfactual path.
- **Retirement of older workers** reduces the current labour force: the PPC **shifts inward** — productive potential falls outright.
## (c) Why high-tech migrant wages exceed hospitality wages [6]
**Demand side (MRP):**
[chain]
high-tech migrants are college-educated, often in science
their marginal physical product is higher
their output sells at high value → MRP much higher
labour demand curve far to the right → higher wages
[/chain]
**Supply side:**
[chain]
skilled labour supply is inelastic (long training, scarce qualifications)
unskilled/hospitality supply is elastic and abundant (many can do the work)
wage settles high where scarce skills meet strong demand, low where abundant labour meets modest MRP
[/chain]
[app]
Some educated migrants become high-tech entrepreneurs, earning profit income on top; migrants concentrated in particular areas can over-supply local unskilled markets, further depressing hospitality pay. (The data note migrants overall earn 12% below the average — composition explains the split.)
[/app]
## (d) Macro impact of restoring pre-2019 migration [8]
[chain]
labour supply rises → **aggregate supply increases** → capacity grows, price pressures ease
migrants spend their incomes (high MPC) → **AD rises with a strong multiplier**
well-educated migrants are 3× likelier to found businesses → job creation (~200,000 was lost without them)
both AD and AS rise → GDP grows
[/chain]
[eval]
- **Balance of payments**: remittances flow out (a debit), worsening the current account.
- Crowding-out claim ("immigrants take domestic jobs") needs a fixed-lump-of-labour assumption; the joint AD+AS expansion refutes it in aggregate, though specific groups may face wage competition.
- Inflation: labour-shortage relief in high-vacancy industries (Fig 1.1) directly damps wage-push pressure.
[/eval]
[verdict]
Restoring migration would raise growth, employment and price stability — the aims mostly benefit; the balance of payments probably worsens via remittances. Net macroeconomic effect: clearly positive.
[/verdict]
`,

"w24b-q2": `
[def]
**Total utility** — overall satisfaction from consumption; **marginal utility** — the addition from one more unit, which (by the law of diminishing MU) falls as consumption rises within a period.
[/def]
## What the theory explains
[chain]
rational consumer equates MU-per-dollar across goods: MUa/Pa = MUb/Pb (equi-marginal principle)
price of A falls → MUa/Pa now exceeds other ratios
consumer reallocates spending toward A until ratios equalise
diminishing MU means more A is bought as its price falls
price–quantity pairs trace a **downward-sloping demand curve**
[/chain]
[diagram:mu {} The MU curve read against price gives the individual demand curve]
This applies to normal and (non-Giffen) inferior goods alike — a genuinely general account of the inverse price–quantity link.
## Why it cannot *fully* explain the link
[eval]
- **Rationality is overstated**: imperfect information, bounded rationality and advertising drive real purchases; consumers do not compute marginal utilities.
- The theory **cannot separate income from substitution effects** — so it cannot account for **Giffen goods**, where demand rises with price; indifference analysis is needed.
- **Ceteris paribus** rarely holds: every change in tastes, income or other prices requires re-estimating the whole schedule.
- Assumes the **marginal utility of money is constant** — but a dollar's utility differs between someone earning $10,000 and someone earning $100,000, and changes as spending proceeds.
- **One-off, indivisible purchases** (a house) defeat marginal adjustment — no smooth "one more unit" exists.
- Utility is unmeasurable — the cardinal scale underlying the theory is a fiction.
[/eval]
[verdict]
Marginal utility theory captures the essential mechanism — diminishing satisfaction makes consumers buy more only at lower prices — and thus explains the demand curve's direction. But "fully" fails: it cannot handle Giffen cases, measurement, non-rational behaviour or lumpy goods. It is the right first approximation, superseded for completeness by indifference-curve analysis.
[/verdict]
`,

"w24b-q3": `
[def]
**Privatisation** — the sale of state-owned corporations to the private sector (broadly, private provision of formerly state-provided goods/services). "Improved allocation of resources" = gains in allocative, productive or dynamic efficiency.
[/def]
## The case for privatisation improving allocation
[chain]
profit motive + shareholder scrutiny → costs cut, X-inefficiency squeezed
competition (where the industry splits into competing firms) → prices toward MC
access to capital markets frees investment from fiscal politics
sale proceeds repay government debt; loss-making burdens leave the taxpayer
resources freed for education/health — development gains
[/chain]
Analysis: compare a state monopoly with a more competitive post-privatisation structure (oligopoly/monopolistic competition) — output rises, prices fall toward competitive levels.
## Why "always" fails
[eval]
- **A state monopoly may simply become a private monopoly** — with high entry barriers, competition is unrealistic; private incentives then *worsen* allocation (profit-maximising output restriction).
[/eval]
[diagram:monopoly {"profit":true,"dwl":true} Privatised monopoly without competition: restricted output and DWL persist — now with private profit]
[eval]
- **Natural monopolies** (rail track, water pipes) cannot sensibly be broken up — duplication wastes resources; the "final mile" problem remains.
- Most privatisations need a **regulator** (price caps, investment review) — evidence that market forces alone were not trusted to allocate well.
- **Externalities**: private firms count only private costs/benefits — pollution and social service obligations are dropped unless regulated.
- **Equity and fiscal effects**: profitable public assets' future income streams are lost; redundancies raise benefit spending.
- Outcomes vary hugely by sector and by the quality of regulation — telecoms privatisations mostly succeeded (technology enabled competition); water/rail records are mixed at best.
[/eval]
[verdict]
Privatisation improves resource allocation *where competition is feasible or regulation is competent* — the discipline of markets and shareholders is real. Where the industry is a natural monopoly, externality-heavy, or sold into a vacuum of regulation (the typical IMF/World Bank conditionality context in low-income countries), allocation can worsen. "Always" is indefensible; "conditionally, often" is right.
[/verdict]
`,

"w24b-q4": `
[def]
**Standard of living** — material wellbeing (real income per head and what it buys) and non-material wellbeing (health, education, leisure, environment). The data offered are all macro aggregates or rates of change.
[/def]
## What each statistic contributes
| Statistic | Use for SoL | Problem |
| GNI 18.5bn pesos | aggregate income | not per capita, not real, one year only |
| nominal wages +2.8% | money incomes rising | must deflate: with inflation 3.4%, **real wages fell ≈0.6%** |
| disposable income +1.2% | post-tax spending power | still below inflation → real fall |
| unemployment 4.2% | high employment supports incomes | says nothing about job quality/informality |
| population growth 1.1% | needed for per-capita conversion | growth of population dilutes GNI growth |
| inflation 3.4% | the deflator for everything above | moderate but above income growth |
[chain]
combine: nominal wages (+2.8%) and disposable income (+1.2%) both grew slower than prices (+3.4%)
real incomes **fell** in 2020
GNI unadjusted for population and prices cannot show material SoL
so the statistics, correctly read, suggest a slight deterioration in material living standards
[/chain]
## Evaluation
[eval]
- **No time periods/base years** are specified for some data — improvement or deterioration cannot be firmly established.
- Population *size* (plus a price index) is needed to compute real GNI per capita — the given growth rate alone is insufficient.
- All measures are averages: distribution (Gini), poverty rates are absent.
- **Non-material SoL is wholly missing**: education, health, life expectancy, hours worked — HDI, MEW or MPI would be needed.
- 2020 was a pandemic year — a single-year snapshot is unrepresentative.
[/eval]
[verdict]
The statistics permit only a limited, mostly material assessment — and even that requires deflating, which reveals falling real incomes. For a genuine judgement of Mexico's standard of living they must be converted to real per-capita terms and supplemented with distributional and non-monetary indicators.
[/verdict]
`,

"w24b-q5": `
[def]
**Long-term economic growth** — expansion of productive capacity (outward PPC shift) from more/better labour, capital and technology, measured by rising real GDP. Low-income countries save little — a **savings gap** — so investment must be financed externally: foreign governments (e.g. Belt and Road), international agencies (IBRD/World Bank, IMF), sovereign funds, or MNC private capital.
[/def]
## The case for borrowing cheap to grow
[chain]
low incomes → low savings → investment starved
foreign borrowing at very low interest fills the gap
funds infrastructure and development projects; MNC investment builds factories directly
AS and AD rise; capacity expands
if the return on projects (MEC) exceeds the interest rate, growth **self-finances the debt**
[/chain]
[diagram:ppc {"shift":"out"} Debt-financed investment aims to shift the PPC outward faster than repayments accumulate]
## Evaluation — the risks
[eval]
- **Interest-rate risk**: rates did not stay low. When US$ rates rise, dollar-denominated debt-service costs jump and low-income currencies depreciate — repayments balloon in local terms; the current account deteriorates as interest is paid.
- **Project quality is decisive**: "vanity projects" (roads to nowhere) add debt without return — MEC below the interest rate means the strategy fails by construction.
- **Tied lending**: if the lender requires its own contractors and materials, the injection leaks straight back out and the current account suffers.
- **Commodity dependence**: a price slump cuts export earnings and the exchange rate simultaneously — precisely when debt service is hardest.
- Depends on the **mix**: the smaller the domestically funded share, the greater the exposure; but if domestic funds simply do not exist, the alternative to borrowing may be stagnation.
[/eval]
[verdict]
Borrowing cheap foreign money for growth is sound *if and only if* it funds projects whose returns exceed the (eventual, not initial) cost of the debt in the currency of repayment. The 2010s showed both faces: genuine infrastructure-led growth in some countries, and debt distress (Sri Lanka, Zambia) where returns fell short or rates turned. The approach is a leveraged bet on project quality and global rates — powerful, and dangerous.
[/verdict]
`,

"w24c-q1": `
## (a)(i) Limit pricing vs predatory pricing [4]
[def]
**Limit pricing** — an existing supplier sets price low enough (near average cost, normal profit only) that potential entrants judge the market not worth entering — a deterrent aimed at firms *outside* the market.
**Predatory pricing** — a firm sets price below unit cost (short run) to force an existing rival *out* of the market, raising prices afterwards to recoup; anti-competitive and illegal under antitrust law.
[/def]
## (a)(ii) Evidence in the article? [2]
[app]
Limit pricing: yes — huge cash reserves mean they "could undercut possible new entrants and prevent competition"; investors wary of funding competitors, and potential owners prefer selling out to competing. Predatory pricing: suggested at most — new owners choosing to sell/leave rather than fight could reflect feared predation, but no below-cost pricing is documented.
[/app]
## (b) Three positive macroeconomic effects [6]
1. **Employment**: expansion of the five giants creates jobs directly and through suppliers — lower unemployment.
2. **Aggregate demand/growth**: record sales and profits (US$68bn combined) mean investment and incomes that raise AD and real GDP, with multiplier effects.
3. **Development/productivity**: online working and shopping infrastructure raised whole-economy productivity during the pandemic — a capacity (AS) gain; tax receipts (where paid) fund public spending.
(Also creditable: export earnings improving the balance of payments; downward price pressure from platform efficiency restraining inflation.)
## (c) "Bad for consumers, bad for competition, causes inequality" [8]
**Support (article + theory):**
[app]
Article: profits dwarf salaries ($52,000 earned in 4 seconds); a firm blocked union membership; tax avoidance; expansion into adjacent markets; investors deterred from funding rivals; sell-out pressure on potential competitors. Theory: dominance → restricted output, higher prices, less choice; monopoly profits concentrate wealth → inequality; small firms forced out.
[/app]
**Against:**
[app]
Article: consumers *welcomed* the ability to work and shop online while confined at home — clear consumer benefit. Theory: giant firms enjoy scale economies that can cut prices, and profits can fund innovation and R&D (creative destruction — the article's own Schumpeter reference).
[/app]
[verdict]
Partially supported: the competition and inequality concerns have both textual and theoretical backing, but the blanket "bad for consumers" is contradicted by the article itself and by scale/innovation theory. The statement is not always true.
[/verdict]
`,

"w24c-q2": `
[def]
**Negative production externalities** — costs of production borne by third parties (pollution's "spill-over"), so MSC > MPC. The market, allocating by private cost, over-produces: allocative inefficiency — resources are not allocated to maximise society's satisfaction (MSB = MSC fails).
[/def]
[diagram:externality {"type":"negProd"} The failure: market output Qm exceeds the social optimum Q*, creating a welfare loss]
## How indirect taxation addresses it
[chain]
indirect tax per unit imposed ≈ MEC
firms' private cost curve shifts up toward MSC
price rises, quantity falls toward Q*
polluter pays; the DWL shrinks
allocative efficiency approached; tax revenue can fund clean-up or compensation
[/chain]
[diagram:tax {} The tax shifts supply up; the market now faces something like the true social cost]
## The extent of its effectiveness
[eval]
- **Calibration**: the "right" tax equals MEC — unknowable in practice; set too low, failure persists; too high, output falls below optimum and unemployment results.
- **Inelastic demand**: large firms selling price-inelastic products pass the tax on with little quantity change — revenue without much correction.
- **Time**: contracts and production processes adjust slowly; effects take years.
- **Administration**: costly, bureaucratic, hard to monitor and enforce — especially for diffuse pollution sources.
- **Regressive**: the burden falls proportionally hardest on low-income consumers.
- Alternatives may do better: **pollution permits** give quantity certainty; regulation gives directness; each has its own failures — the comparison, not the tax alone, decides policy.
[/eval]
[verdict]
Indirect taxation addresses the *cause* — the gap between private and social cost — which regulation only suppresses, and it does so while preserving incentives to abate. Its extent is limited by measurement, elasticity and enforcement: expect meaningful but partial correction, best combined with permits or standards for the most damaging emissions.
[/verdict]
`,

"w24c-q3": `
[def]
**Perfectly competitive labour market**: many employers and workers, homogeneous labour, perfect information — wage set where market supply meets demand (MRP); each firm a wage taker. **Monopsony**: a single/dominant buyer of labour whose marginal cost of labour (MCL) exceeds the supply-curve wage (ACL), because hiring one more worker raises all workers' wages.
[/def]
## The theoretical basis of the statement
[chain]
monopsonist hires where MCL = MRP
pays the *supply-curve* wage at that employment: Wm
Wm < the competitive wage Wc, and Lm < Lc
workers paid below MRP — monopsony exploitation
so, ceteris paribus, competitive wages are higher
[/chain]
[diagram:labour {"type":"monopsony"} Monopsony outcome: Wm and Lm below the competitive Wc and Lc]
## Why "always" fails
[eval]
- **Intervention reverses the ranking**: a minimum wage or union bargaining in the monopsony market can raise its wage to — or *above* — the competitive market's level (the monopsony's wage floor raises employment too, so it is politically easy).
[/eval]
[diagram:labour {"type":"monopsonyMin"} A wage floor in monopsony can lift both wage and employment — potentially above a competitive comparator]
[eval]
- **The comparison depends on the markets compared**: a monopsony with very high MRP (capital-rich industry) can pay more than a competitive market for low-MRP work — the theorem holds only for the *same* demand and supply curves.
- **Capital substitution and factor proportions** condition how far monopsony wages stay low.
- **Union productivity effects** (training) can shift MRP in either market, changing the ranking.
- Competitive-market high wages may not persist: labour supply responds, entering workers bid wages back down in the long run.
[/eval]
[verdict]
As a like-for-like theoretical proposition the statement is correct — buyer power depresses wages below the competitive level. "Always" fails in reality: minimum wages, unions and cross-industry differences in MRP routinely produce monopsony wages at or above competitive ones. The statement describes a tendency, not a law.
[/verdict]
`,

"w24c-q4": `
[def]
**Inflation** — a sustained rise in the general price level. **Money supply** — chiefly commercial-bank deposits plus banks' balances at the central bank (cash is the small part). The statement is a syllogism: control M → M causes P → therefore control P. Both premises are questionable.
[/def]
## The analysis behind the claim
[chain]
quantity theory: MV = PY
if V stable and Y at capacity
ΔM → ΔP proportionally
central bank instruments — open-market operations (selling securities drains deposits), QE/QT, interest rates — steer M
therefore steering M steers inflation
[/chain]
[diagram:moneyMarket {"shift":true} Central bank operations shift the money supply, moving interest rates and hence AD]
## Evaluating premise 1: can central banks control M?
[eval]
- The money supply is **hard even to measure** (multiple definitions, M0–M4) — controlling an ill-defined aggregate is harder still.
- Most money is created by **commercial bank lending**, which responds to credit demand and confidence, not central bank fiat; interest-rate changes affect it loosely.
- Perverse links: higher rates can *raise* deposits (saving), expanding measured M.
[/eval]
## Evaluating premise 2: does ΔM cause inflation?
[eval]
- The M→P link needs **stable velocity** — but V shifts with financial innovation and crises: QE multiplied base money with almost no inflation while V collapsed.
- With **spare capacity**, extra M raises output (Y), not just prices.
- Inflation can be **cost-push** (energy, supply shocks) — squeezing M then fights the symptom at a high output cost; contractionary fiscal policy may control demand-pull inflation more effectively in some cases.
[/eval]
[verdict]
Both links in the chain are loose: control of the money supply is partial (banks create most money), and money growth translates into inflation only conditionally (velocity, capacity, cause of inflation). Central banks *can* control inflation over the medium term — but they do it mainly through interest rates and expectations management, not through money-supply targeting, which was tried and abandoned in the 1980s precisely because this syllogism failed.
[/verdict]
`,

"w24c-q5": `
[def]
**Globalisation** — free trade, capital/labour mobility, technology transfer. Its main negative effect on high-income economies: low-cost imports displace domestic production, causing (structural) unemployment in exposed industries. A **tariff** — a tax on imports raising their domestic price to shield those industries.
[/def]
## What high tariffs do
[chain]
tariff raises import prices
domestic production expands (protected jobs saved)
imports fall; tariff revenue accrues to government (re-investable)
the negative globalisation effect — import-competition unemployment — is reduced
[/chain]
[diagram:tariff {} The tariff: domestic output rises Q₁→Q₂, imports shrink, government collects revenue — but two DWL triangles appear]
## Evaluation
[eval]
- **Welfare costs**: consumers pay higher prices on both imports and domestic substitutes; the production triangle (inefficient home output) and consumption triangle (choked-off purchases) are pure deadweight loss; consumer choice shrinks.
- **Retaliation**: trading partners answer in kind — a trade war shrinks exports and misallocates resources globally; the country can end up with *more* unemployment in export sectors than it saved in protected ones.
- **Trade diversion and efficiency**: production shifts from world least-cost suppliers to protected domestic firms — allocative and productive efficiency both fall.
- **Long-run complacency**: protected industries lose the incentive to restructure; the adjustment is postponed, not avoided — at compound cost.
- **Cost-push**: dearer imported inputs raise domestic production costs and prices economy-wide.
- Better-targeted alternatives exist: retraining and mobility support for displaced workers address the harm directly without the welfare losses.
[/eval]
[verdict]
High tariffs buy visible, concentrated relief (protected jobs, revenue) at a diffuse but larger cost (consumer welfare, efficiency, retaliation, complacency) — a net loss by standard cost–benefit analysis unless the protected sectors carry genuine strategic weight or adjustment externalities. The negative effects of globalisation are real, but supply-side adjustment policies dominate tariffs as a remedy.
[/verdict]
`

});
