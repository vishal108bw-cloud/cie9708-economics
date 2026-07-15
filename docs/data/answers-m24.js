/* Model answers — 9708/42 Feb/Mar 2024 */
window.ANSWERS = window.ANSWERS || {};
Object.assign(window.ANSWERS, {

"m24-q1": `
## (a) Cause of the price rise; was it market failure? [5]
The rise was caused by the **global shortage of natural gas** (much electricity is gas-generated) worsened by **faults and closures of nuclear plants** in France and the UK — 18 of 56 French plants shut by January 2022.
[def]
Market failure — the price mechanism fails to account for all costs and benefits in setting equilibrium, so resources are allocated inefficiently (MSC ≠ MSB).
[/def]
[app]
The price rise itself reflects genuine scarcity: supply fell, so a higher price is the market *working*, transmitting the signal correctly. The article gives no evidence of allocative inefficiency — so it **cannot be concluded** the price rise was market failure. (One could argue the monopoly position of the company is a market imperfection, but the *price rise* was scarcity-driven.)
[/app]
## (b) Evidence of increased competition or efficiency? [4]
- Competitors can buy **more** discounted (40%) power from the dominant firm → rivals' costs fall → *some* evidence competition may increase.
- Against efficiency: the cost of the price cap reduced the firm's ability to finance renewable projects and new reactors → dynamic efficiency likely **falls**; reactors closed through corrosion/poor maintenance show existing productive inefficiency; lower profits reduce funds for investment.
[verdict]
Some evidence of increased competition; no evidence of increased efficiency — if anything the reverse.
[/verdict]
## (c)(i) Equality vs equity [3]
[def]
**Equality** — an equal distribution of income and wealth across society: everyone receives the same.
**Equity** — fairness or justice in distribution; a normative judgement (e.g. treating like cases alike — horizontal equity — and unlike cases appropriately differently — vertical equity).
[/def]
An equal outcome need not be fair (identical bills for rich and poor), and a fair outcome need not be equal.
## (c)(ii) Did the French actions increase equality or equity? [8]
**Consumers:**
[chain]
capping the rise at 4% instead of 35% rescued millions of households from excessive bills
energy takes a larger share of poor households' budgets — the cap is worth relatively more to them → some gain in *equity*
but rich and poor both benefit, and the rich (larger consumption) gain more in absolute terms
so greater *equality* between consumers is not established
[/chain]
The tax cut on electricity may improve consumer equity for the same reason — but indirect-tax relief is untargeted.
**Producers:**
[chain]
small competitor firms obtain cheaper wholesale electricity at the dominant firm's expense
suggests some levelling — equality between producers may rise
but private shareholders of the dominant firm suffer a value loss they did not cause — arguably *inequitable* treatment
and the electricity tax cut may benefit the large firm more than rivals
[/chain]
[verdict]
For consumers there is a plausible equity gain (protection from excessive prices) but no clear equality gain; for producers the effects cut both ways and no firm conclusion is possible. Price changes alone cannot be mapped cleanly onto fairness.
[/verdict]
`,

"m24-q2": `
[def]
Climate change is driven by **negative externalities**: production and consumption that emit greenhouse gases impose costs (rising temperatures, extreme weather) on third parties — costs absent from market prices. MSC > MPC, so carbon-intensive output is over-produced at the market equilibrium.
[/def]
[diagram:externality {"type":"negProd"} Carbon-intensive production: MSC above MPC; free market at Qm over-produces relative to Q*, creating a deadweight welfare loss]
## Intervention through the price mechanism
**Carbon/indirect taxation (Pigouvian tax):**
[chain]
tax per unit of emissions raises firms' private costs
MPC shifts up towards MSC
price rises, quantity falls toward Q*
the externality is internalised — polluter pays
welfare loss reduced; allocative efficiency improves
[/chain]
Working *with* the price mechanism preserves choice and incentives: firms with cheap abatement options cut emissions rather than pay, driving innovation in clean technology. **Tradable pollution permits** achieve the same through quantity: a capped supply of permits creates a market price for carbon, and abatement happens where it is cheapest. **Subsidies to substitutes** (renewables, public transport) lower the relative price of clean alternatives, switching demand.
## Evaluation of effectiveness
[eval]
- The link between any one activity and climate change is hard to establish, and **MEC is extremely difficult to measure** — the tax may be set too low (externality persists) or too high (output falls below optimum): government failure.
- **PED matters**: energy demand is price-inelastic in the short run, so a tax raises revenue but cuts emissions little; effects build only in the long run.
- Carbon taxes are **regressive**, hitting low-income households hardest — political resistance (fuel protests) limits the feasible rate.
- **Carbon leakage**: firms relocate to untaxed jurisdictions; climate is a global externality, so unilateral price intervention is diluted without international coordination.
- Alternatives may outperform prices in specific cases: outright **bans/regulation** give certainty of outcome for the worst emissions (e.g. coal phase-outs), though they ignore differences in abatement cost.
[/eval]
[verdict]
Price-mechanism intervention is the right foundation — it internalises the externality at least cost and rewards innovation — but its effectiveness is limited by measurement problems, inelastic short-run demand, regressiveness and international leakage. The strongest case is a combination: a rising, predictable carbon price supplemented by regulation where certainty matters and international agreement to prevent free-riding.
[/verdict]
`,

"m24-q3": `
[def]
A perfectly competitive labour market has many employers and many homogeneous workers, perfect information and free entry: the wage W* is set where market demand for labour (= MRP) equals market supply, and each firm is a wage taker. A **trade union** is an organisation of workers that bargains collectively, principally to raise wages.
[/def]
## Analysis: the statement's mechanism
[chain]
union negotiates a wage Wu above the equilibrium W*
employment demanded contracts along the MRP curve
labour supplied at Wu exceeds labour demanded
excess supply of labour → unemployment among those willing to work at Wu
[/chain]
[diagram:labour {"type":"union"} Union wage above equilibrium: employment falls from L* to Ld and excess supply Ld–Ls emerges]
So the standard model supports the statement: a wage above equilibrium raises wages for insiders and creates unemployment.
## Evaluation: why "always" fails
[eval]
- **Elasticities decide the size**: if demand for labour is inelastic (labour hard to replace, small share of costs), the employment loss is minimal; the wage gain dominates.
- **Productivity effects**: unions can raise productivity — training, lower turnover, better morale and communication — shifting MRP right; wages rise with **no** fall (possibly a rise) in employment. Conversely, if firms respond by substituting capital, unemployment may rise further than the simple model predicts.
- **Union power varies**: if the union cannot achieve a wage above W* (weak membership, competitive product market), nothing changes at all.
- **Bargaining scope**: unions often negotiate wage-employment packages, accept productivity deals, or phase increases — outcomes off the simple demand curve.
- If the "competitive" benchmark is inaccurate — any element of employer power — a union wage rise can *raise* employment (monopsony logic).
[/eval]
[verdict]
The statement holds only in the textbook case of an effective union wage floor in an otherwise unchanged competitive market. Higher wages are likely; higher unemployment is *not* inevitable — it depends on elasticities of demand and supply, productivity responses, and the union's actual power. "Always" is too strong.
[/verdict]
`,

"m24-q4": `
[def]
**Cost-push inflation** — a sustained rise in the price level originating from rising costs of production (wages outstripping productivity, imported raw materials, energy, indirect taxes), independent of demand.
[/def]
[chain]
production costs rise
firms pass costs into prices — SRAS shifts left
price level rises while real output falls
stagflationary pressure: inflation with lower output/employment
[/chain]
[diagram:adas {"model":"keynesian","shift":"as-left"} Cost-push inflation: AS shifts left, prices up, output down]
## Policies and analysis
**Short-run cost relief:** cut indirect taxes on inputs/fuel, subsidise key costs, remove tariffs on imported inputs; incomes policies to restrain wage growth. Each directly lowers costs, shifting AS back right.
**Exchange rate:** a stronger currency cuts import prices — effective for imported cost-push.
**Long-run supply-side policy:** investment in education, skills and infrastructure raises productivity, so unit labour costs fall; competition policy restrains price-setting power.
[diagram:adasGrowth {} Supply-side success: capacity grows and the price level pressure eases]
**Demand-side restraint** (higher interest rates, tighter fiscal policy) can suppress the *symptom* — but works by creating slack, not by removing the cost pressure.
## Evaluation
[eval]
- Subsidies and indirect-tax cuts **worsen the budget** and may need borrowing; once granted they are politically hard to remove; they treat symptoms while the cost pressure persists.
- Removing tariffs hurts domestic producers' incomes and may raise unemployment in protected sectors.
- Incomes policies provoke union opposition and industrial disruption, and distort relative wages.
- Supply-side investment is the durable cure but is **slow**, expensive (opportunity cost), and the spending itself adds to AD — briefly *adding* inflationary pressure; new technology can raise short-run unemployment.
- Demand restraint against a supply shock deepens the downturn — high output cost per point of disinflation.
[/eval]
[verdict]
In the short run, targeted cost relief (tax cuts on inputs, appreciation) is most effective but fiscally costly and temporary; in the long run only productivity-raising supply-side policy removes the underlying pressure. The best programme sequences the two — immediate relief plus credible long-run supply-side investment — while avoiding a pure demand squeeze that pays for lower inflation with recession.
[/verdict]
`,

"m24-q5": `
[def]
**Globalisation** — growing integration of economies through free trade, capital and labour movement, and technology transfer. **Economic growth** — a rise in real GDP (per capita); **living standards** — broader wellbeing: consumption, health, education, housing, environment.
[/def]
## How globalisation raises growth in high-income economies
[chain]
freer trade → specialisation by comparative advantage
larger export markets for high-value services and manufactures
technology transfer and competition raise productivity
inflows of capital and skilled labour expand capacity
real GDP rises
[/chain]
## From growth to living standards
[chain]
higher output → higher incomes and consumption
higher tax revenues fund health, education, housing, infrastructure
typically associated with lower poverty, better housing and lower infant mortality
[/chain]
## Evaluation: is the improvement "automatic"?
[eval]
- Growth is a **quantitative** measure; living standards are qualitative. Nothing guarantees the gains are used for welfare — distribution decides who benefits.
- Globalisation-led growth has visible **losers within** high-income economies: cheap imports displace manufacturing workers → structural unemployment and regional decline; average GDP can rise while many households' living standards stagnate.
- Extra long-distance transport and production create **negative externalities** (emissions, congestion) that lower true living standards — GDP counts none of this.
- Gains depend on policy: retraining, redistribution and public investment are needed to spread the benefits — i.e. the improvement is conditional, not automatic.
- Exposure to global shocks (financial crises, supply-chain disruption) adds volatility that can reverse gains.
[/eval]
[verdict]
Globalisation plausibly raises growth in high-income economies, and growth *enables* better living standards. But "automatically" is wrong: the link runs through distribution, government use of the proceeds, and externalities. Without complementary domestic policy, globalisation can raise GDP while leaving significant groups worse off.
[/verdict]
`

});
