/* Model answers — 9708/42 Feb/Mar 2024 */
window.ANSWERS = window.ANSWERS || {};
Object.assign(window.ANSWERS, {

"m24-q1": `
## (a) Cause of the price rise; was it market failure? [5]
The rise in French electricity prices was driven by two supply-side shocks. First, a **global shortage of natural gas**: much electricity is generated in gas-fired power plants, so a contraction in gas supply raised the marginal cost of generation and shifted the electricity supply curve left. Second, and reinforcing it, **faults and forced closures of nuclear plants** in both France and the UK — 18 of France's 56 reactors were offline by January 2022 after corrosion-related safety fears — removed a large block of cheap baseload capacity from a company deriving 70% of its output from nuclear.
[diagram:sd {"sShift":"left","xlab":"Quantity of electricity","ylab":"Price","dLabel":"D","sLabel":"S"} Twin supply shocks (gas shortage + reactor outages) shift electricity supply left, raising the equilibrium price]
[def]
**Market failure** — a situation where the free-market price mechanism fails to allocate resources so as to maximise total social welfare, so that at the market quantity marginal social benefit ≠ marginal social cost (allocative inefficiency).
[/def]
[app]
The key point is that a price rise caused by genuine scarcity is the price mechanism **working correctly**, not failing: the higher price rations the reduced supply and signals producers to economise. The article gives no evidence that the pre-intervention price failed to reflect the true social costs and benefits of electricity — there is no externality, information failure or missing market identified in the rise itself. One *could* argue the dominant firm's monopoly position (competitors buy at a 40% discount) is a market imperfection, and that generation carries environmental externalities, but the specific *price rise* described was a scarcity phenomenon.
[/app]
[verdict]
It cannot be concluded from the article that the price rise was an example of market failure; on the evidence it was the price mechanism responding to a supply shock.
[/verdict]
## (b) Evidence of increased competition or efficiency? [4]
Working through the article for each:
- **Competition** — the government instructed the dominant firm to sell *more* discounted (40%) power to competitors. Lower wholesale costs for rivals could let them compete more effectively → some evidence competition may rise. But forcing a partly state-owned firm to subsidise rivals is an administrative act, not organic competition, and could deter future investment by those rivals if the discount is temporary.
- **Efficiency** — the evidence points the other way. The cost of capping household prices reduced the firm's ability to finance renewable projects and new reactors, undermining **dynamic efficiency** (less investment in future capacity/technology). The reactor closures arose from corrosion and poor maintenance — signs of existing **productive inefficiency**. Falling monopoly profits shrink the retained earnings that fund R&D.
[verdict]
There is some limited evidence of increased competition (cheaper wholesale access for rivals) but no evidence of increased efficiency — if anything the government's actions reduce dynamic and productive efficiency.
[/verdict]
## (c)(i) Equality vs equity [3]
[def]
**Equality** — an equal distribution of income and wealth across society: everyone receives the same amount, regardless of circumstances.
**Equity** — fairness or justice in the distribution, a normative judgement about what people *deserve* or *need*. It has two dimensions: **horizontal equity** (identical treatment of those in identical situations — the same electricity tariff for two identical households) and **vertical equity** (appropriately different treatment of those in different situations — e.g. protecting low-income households more).
[/def]
A distribution can be equal without being equitable (an identical flat charge burdens the poor far more than the rich), and equitable without being equal — so the two concepts can pull in opposite directions.
## (c)(ii) Did the French actions increase equality or equity? [8]
**For consumers:**
[chain]
capping the price rise at 4% rather than the expected 35% shielded millions of households
electricity is a necessity taking a larger share of poor households' budgets (a regressive spending pattern)
so the cap is worth relatively more, in proportional terms, to low-income consumers → a plausible gain in **vertical equity**
but the cap benefits *all* consumers, and the rich consume more electricity in absolute terms
so in absolute money terms the rich may gain more → greater consumer **equality** is not established
[/chain]
The tax cut on electricity works the same way — it may improve equity by protecting the vulnerable, but as an untargeted, across-the-board measure it also subsidises high-consumption wealthy households, weakening any equalising effect.
**For producers:**
[chain]
small competitor firms obtain cheaper wholesale electricity, at the expense of the dominant firm
this narrows the cost advantage between large and small suppliers → a possible gain in producer **equality**
but the private shareholders of the dominant firm suffer a fall in share value they did not cause
imposing a loss on one group of owners to benefit rivals is arguably **inequitable** (horizontal equity violated — like firms treated unlike)
and the electricity tax cut may actually benefit the large incumbent more than its smaller rivals, reversing the equalising effect
[/chain]
[eval]
- The effects on equity are **ambiguous and uncertain** because "fairness" is a value judgement — one observer's fair protection of consumers is another's unfair expropriation of shareholders.
- The measures are **poorly targeted**: a universal price cap and tax cut are blunt instruments that aid rich and poor alike, so neither cleanly improves equality.
- Price changes cannot be mapped directly onto fairness at all for producers — there is no reason a lower price is "fairer" to any particular firm.
[/eval]
[verdict]
For consumers there is a defensible case that equity improved (protection from excessive necessity prices) but no clear improvement in equality. For producers the effects cut both ways and no firm conclusion is possible — small firms may gain relative equality while the incumbent's shareholders suffer an arguably inequitable loss. Overall the actions are more plausibly equity-motivated than equality-enhancing, but the untargeted design leaves even that judgement uncertain.
[/verdict]
`,

"m24-q2": `
[def]
**Climate change** is driven by **negative externalities of production and consumption**: greenhouse-gas-emitting activities impose costs (rising temperatures, extreme weather, sea-level rise, biodiversity loss) on third parties — including future generations — that are not reflected in market prices. For an emitting good, marginal social cost exceeds marginal private cost (MSC > MPC), so the free-market equilibrium output exceeds the socially optimal output where MSB = MSC. The atmosphere is also a missing market (no property rights over it), compounding the failure.
[/def]
[diagram:externality {"type":"negProd"} Carbon-intensive production: MSC lies above MPC; the free market produces Qm, beyond the optimum Q*, with a deadweight welfare loss triangle]
## Intervention through the price mechanism
The price mechanism can be harnessed to internalise the externality — making polluters face the true social cost.
**Carbon / indirect (Pigouvian) taxation:**
[chain]
government imposes a tax per unit of emissions ≈ the marginal external cost
firms' private costs rise; the supply curve (MPC) shifts up toward MSC
market price rises, quantity demanded falls toward Q*
the externality is internalised — the polluter pays
the deadweight welfare loss shrinks and allocative efficiency improves
tax revenue is raised, which can fund clean technology or compensate victims
[/chain]
[diagram:tax {} A specific carbon tax shifts supply up by the tax per unit; output falls toward the social optimum, with the burden shared between consumers and producers by relative elasticities]
A key virtue: firms with *cheap* abatement options cut emissions rather than pay the tax, while those with expensive abatement pay — so the same emissions reduction is achieved at least total cost, and there is a permanent incentive to innovate in cleaner methods.
**Tradable pollution permits** achieve the same via quantity: government caps total emissions and issues/auctions permits up to the cap; a market price for carbon emerges, and abatement again occurs where cheapest. **Subsidies to clean substitutes** (renewables, public transport, EVs) lower their relative price and switch demand away from carbon-intensive goods.
## Evaluation of effectiveness
[eval]
- **Measurement / information failure** is the binding constraint: the marginal external cost of a tonne of carbon is genuinely unknown (it depends on uncertain long-run climate damage). Set the tax too low and over-production persists; too high and output falls below Q* — a form of government failure either way.
- **Price elasticity of demand**: energy demand is highly price-inelastic in the short run (few substitutes, habitual use), so a tax raises revenue but cuts emissions only modestly at first; the quantity effect builds only over the long run as substitutes develop.
- **Regressiveness and political feasibility**: carbon taxes take a larger share of low incomes and raise the cost of essentials — provoking resistance (e.g. fuel protests) that caps the politically feasible rate below the optimal one.
- **Carbon leakage and the global nature of the externality**: climate change is a *global* externality, so unilateral national intervention simply relocates emitting production to untaxed jurisdictions, achieving little net reduction. Effective correction requires international coordination (climate agreements) to prevent free-riding.
- **Firms may pass the cost on** where demand is inelastic rather than abate, so the incidence falls on consumers with limited behaviour change.
- **Alternatives can outperform prices** for the worst emissions: outright **regulation or bans** (e.g. phasing out coal generation) give certainty of outcome, valuable where a pollution threshold must not be crossed — though they ignore differences in abatement cost and need monitoring.
[/eval]
[verdict]
Price-mechanism intervention is the correct foundation for tackling climate change: taxes and permits internalise the externality at least cost and reward innovation in a way command-and-control cannot. But their effectiveness in isolation is limited by unmeasurable external costs, inelastic short-run demand, regressiveness, and international leakage. The most effective approach is therefore a *combination*: a credible, rising carbon price to shift incentives, supplemented by regulation where certainty of outcome matters, subsidies to accelerate substitutes, and — decisively — international agreement so that no country free-rides. Government intervention is necessary but must be well-designed and globally coordinated to avoid replacing market failure with government failure.
[/verdict]
`,

"m24-q3": `
[def]
A **perfectly competitive labour market** has many small employers and many homogeneous workers, perfect information and free mobility. The market wage W* is set where market labour demand (the sum of firms' marginal revenue product curves) equals market labour supply; each firm is a **wage taker**, facing a perfectly elastic supply of labour at W*. A **trade union** is an organisation of workers that bargains collectively, chiefly to raise members' wages, but also over conditions, hours and job security.
[/def]
## Analysis: the mechanism behind the statement
[chain]
the union negotiates a wage floor Wu above the market-clearing wage W*
at Wu, employers move up their downward-sloping MRP curve — the quantity of labour demanded contracts
meanwhile more workers are willing to supply labour at the higher wage
so labour supplied exceeds labour demanded at Wu
this excess supply is unemployment among those willing to work at Wu
[/chain]
[diagram:labour {"type":"union"} A union wage Wu above equilibrium: employment falls from L* to Ld, while Ls workers want jobs — the gap Ld→Ls is excess supply (unemployment)]
On this standard model the statement holds: a union wage above equilibrium does raise wages for those still employed and does create unemployment. This is the classic "insider–outsider" outcome — insiders who keep jobs gain, outsiders bear the unemployment.
## Evaluation: why "always" is too strong
[eval]
- **Elasticity of labour demand determines the size of the job loss.** If demand for labour is inelastic — labour is hard to substitute, is a small share of total costs, or the product's demand is inelastic — the fall in employment is small and the wage gain dominates. Only where labour demand is elastic is the unemployment effect large.
- **Productivity (MRP) effects can offset or eliminate the job loss.** Unions can raise productivity through negotiated training, lower labour turnover, better morale and improved communication, shifting the MRP (labour demand) curve rightward. If MRP shifts far enough, employment need not fall at all — wages *and* employment can both rise.
- **Union power is not guaranteed.** If the union is weak, the product market is fiercely competitive, or the firm can relocate/automate, the union may be unable to push the wage above W* in the first place, so nothing changes.
- **Bargaining scope.** Real unions often negotiate over employment as well as wages, accept productivity deals, or phase increases in gradually — producing outcomes off the simple demand curve, with employment protected.
- **The competitive benchmark may be wrong.** If the market actually contains employer (monopsony) power, a union wage set between the monopsony wage and the competitive wage can *raise both wages and employment* — the exact opposite of the statement (a monopsony pays below and hires below the competitive level, and a wage floor removes the incentive to restrict hiring).
- **Time frame.** Any short-run unemployment may be temporary if displaced workers retrain and move, or if higher wages raise aggregate demand.
[/eval]
[verdict]
The statement is true only in the narrow textbook case of an effective union wage floor imposed on an otherwise unchanged, genuinely competitive market with elastic labour demand and no productivity response. Higher wages for those retaining jobs are the likely result; higher unemployment is *not* inevitable — its existence and size depend on the elasticity of labour demand, whether the union raises productivity, the union's actual bargaining power, and above all whether the market really is competitive rather than monopsonistic. The word "always" cannot be sustained.
[/verdict]
`,

"m24-q4": `
[def]
**Cost-push inflation** — a sustained rise in the general price level originating on the supply side: from wages rising faster than productivity, dearer imported raw materials or energy, higher indirect taxes, or a depreciating currency raising import prices. It is independent of the level of aggregate demand.
[/def]
[chain]
production costs rise across the economy
firms pass higher costs into prices to protect margins — short-run aggregate supply (SRAS) shifts left
the price level rises while real output and employment fall
this creates the stagflationary combination of inflation with a contracting economy
[/chain]
[diagram:adas {"model":"keynesian","shift":"as-left"} Cost-push inflation: AS shifts left, raising the price level and lowering real output simultaneously]
## Policies and analysis
**Short-run cost relief (attacking the cause directly):**
- cut indirect taxes on inputs and fuel, or grant subsidies on key costs → lowers firms' costs, shifting AS back right
- remove tariffs on imported inputs → cheaper components
- incomes policies to restrain wage growth → curbs the wage–price spiral
**Exchange-rate policy:** a stronger currency (via higher interest rates, or intervention) lowers import prices — directly effective against *imported* cost-push inflation.
**Long-run supply-side policy:** investment in education, skills, infrastructure and technology raises productivity, so unit labour costs fall and SRAS/LRAS shift right durably; competition and deregulation restrain firms' price-setting power.
[diagram:adasGrowth {} Supply-side success: productive capacity (LRAS) expands, easing the price-level pressure while raising output — the ideal long-run cure]
**Demand-side restraint** (higher interest rates, tighter fiscal policy) can suppress the *symptom* by reducing AD — but only by creating slack (a recession), and it does nothing to remove the underlying cost pressure.
## Evaluation
[eval]
- **Subsidies and indirect-tax cuts worsen the government budget**, requiring borrowing or spending cuts elsewhere (opportunity cost); once granted they are politically very hard to remove, and they treat the symptom while the cost pressure persists.
- **Removing tariffs** exposes domestic producers to competition, cutting their incomes and possibly raising unemployment in protected sectors — a distributional cost.
- **Incomes policies** provoke union opposition and industrial disruption, distort relative wages, and historically have broken down.
- **Supply-side investment is the only durable cure but is slow** (education takes a generation to pay off), expensive (large opportunity cost), and uncertain; worse, the spending itself adds to AD, briefly *adding* to inflationary pressure, and new technology can raise structural unemployment in the short run.
- **Demand restraint against a supply shock is especially costly**: because it works only by opening an output gap, each percentage point of disinflation is bought with lost output and jobs — a high "sacrifice ratio" — and it misdiagnoses a supply problem as a demand one.
- **Effectiveness depends on the source and persistence of the cost shock**: a temporary oil-price spike may be best ridden out (avoiding an over-reaction), whereas an entrenched wage–price spiral needs credibility-based action to anchor expectations.
[/eval]
[verdict]
In the short run, targeted cost relief (cutting indirect taxes on inputs, subsidising key costs, or engineering a currency appreciation against imported inflation) is the most directly effective response, but it is fiscally costly and only temporary. In the long run, only productivity-raising supply-side policy removes the underlying cost pressure without a recession — so the optimal programme sequences the two: immediate, targeted relief to contain the shock, plus a credible long-run supply-side investment plan, while avoiding a pure demand squeeze that pays for lower inflation with lost output and employment. The right mix ultimately depends on whether the cost shock is temporary or entrenched.
[/verdict]
`,

"m24-q5": `
[def]
**Globalisation** — the growing integration and interdependence of the world's economies through freer trade in goods and services, movement of capital and labour, and transfer of technology, alongside strengthened cultural and political ties. **Economic growth** — an increase in real GDP (best measured per capita over time). **Living standards** — a broader concept covering material wellbeing (real income and consumption) *and* non-material wellbeing: health, education, housing, working conditions, the environment and leisure.
[/def]
## How globalisation raises growth in high-income economies
[chain]
freer trade allows deeper specialisation according to comparative advantage
high-income economies export high-value services and advanced manufactures to larger world markets
exposure to global competition, plus technology transfer, raises productivity
inflows of capital and skilled labour expand productive capacity
real GDP rises through both higher aggregate demand and higher potential output
[/chain]
## From growth to living standards
[chain]
higher real output raises incomes and consumption of goods and services
higher tax revenues (income, corporate, VAT) fund public spending on health, education, housing and infrastructure
these are typically associated with lower poverty, better housing and lower infant mortality
so growth *enables* higher living standards
[/chain]
## Evaluation: is the improvement "automatic"?
[eval]
- **Growth is quantitative; living standards are qualitative.** A rise in GDP does not itself guarantee the gains are used to raise welfare — that depends on how the extra output is distributed and spent.
- **Globalisation-led growth creates clear losers *within* high-income economies.** Cheap imports from low-cost economies displace domestic manufacturing workers, causing structural unemployment and regional decline (the "left-behind" regions). Average GDP can rise while many households' real living standards stagnate or fall — so the link from growth to *broad* living standards is broken without redistribution.
- **Negative externalities.** More long-distance transport and higher production generate emissions, congestion and environmental degradation that lower true living standards but are excluded from GDP — so measured growth overstates the welfare gain.
- **Distribution and policy dependence.** Whether growth raises broad living standards depends on complementary policies — retraining displaced workers, progressive taxation, public investment. The improvement is therefore *conditional*, not automatic.
- **Increased volatility.** Deeper integration transmits global shocks (financial crises, pandemics, supply-chain disruption) faster, adding instability that can sharply reverse living-standard gains.
- **Diminishing marginal utility of income.** In already-rich economies, extra GDP may add less to wellbeing than the same growth would in a poorer economy, and beyond a point may trade off against leisure and environmental quality.
[/eval]
[verdict]
Globalisation plausibly raises economic growth in high-income economies, and growth *enables* higher living standards through incomes and public spending. But the claim that this "automatically" improves living standards is wrong: the link runs through distribution (who gains and who is displaced), through how governments use the proceeds, and through uncounted externalities. Without complementary domestic policy — redistribution, retraining, environmental regulation — globalisation can raise average GDP while leaving significant groups, and the environment, worse off. The improvement is real but conditional, not automatic.
[/verdict]
`

});
