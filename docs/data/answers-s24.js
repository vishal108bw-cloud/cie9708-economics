/* Model answers — 9708/41(=43) and 9708/42 May/Jun 2024 */
window.ANSWERS = window.ANSWERS || {};
Object.assign(window.ANSWERS, {

"s24a-q1": `
## (a) The Gini coefficient and its range [3]
[def]
The **Gini coefficient** measures income inequality (less commonly wealth inequality) among a population — derived from the Lorenz curve as area A ÷ area (A+B). It ranges from **0 (perfect equality) to 1 (perfect inequality)** — or 0% to 100%.
[/def]
## (b) Absolute vs relative poverty [3]
[def]
**Absolute poverty** — an individual lacks the financial means to obtain the commodities needed to sustain life; often expressed as income below a fixed "poverty line" per day (e.g. the World Bank's threshold).
**Relative poverty** — income low compared with income levels of other groups in the same society (e.g. below a fraction of median income).
[/def]
## (c) Does Table 1.1 support the conclusion? [6]
[app]
- **Inequality vs literacy ratio**: the data show the *opposite* of the claim — Brazil has the **highest** Gini (0.53) with the **best** literacy ratio (1.01), while Pakistan has the lowest Gini (0.30) with the worst ratio (0.67). No apparent link between inequality and poor female/male literacy.
- **Inequality vs poverty**: higher-Gini countries actually show a *lower* % below the poverty line (Brazil 0.53 → 4.2%; Egypt 0.31 → 32.5%). So no support for inequality leading to greater absolute poverty.
- Five observations cannot establish **cause and effect**, and the table says nothing about *relative* poverty.
[/app]
[verdict]
Table 1.1 does not support the conclusion — if anything the correlations run the other way, and correlation would not prove causation regardless.
[/verdict]
## (d) One supply-side policy and one fiscal policy for greater income equality [8]
**Fiscal policy — more progressive income tax funding transfers:**
[chain]
raise higher-band marginal tax rates
post-tax incomes at the top fall relative to the bottom
revenue funds means-tested benefits / public services used most by the poor
disposable income distribution narrows → Gini falls
[/chain]
**Supply-side policy — state investment in education and training (especially female education, per the article):**
[chain]
low-income groups gain skills and qualifications
their productivity and MRP rise
access to higher-paid occupations widens; labour supply to low-paid work falls
earned income distribution narrows over time — attacks the *cause*, not the symptom
[/chain]
[eval]
- The fiscal route works quickly but may weaken incentives (Laffer-type effects) and can be evaded; the supply-side route is durable and growth-friendly but slow (a schooling generation) and costly.
- Combined, they address both current outcomes and the underlying inequality of opportunity the article emphasises.
[/eval]
`,

"s24a-q2": `
[def]
**Allocative efficiency** — resources produce the combination of goods consumers value most: P = MC. **Productive efficiency** — output at lowest possible cost: production at minimum AC.
[/def]
## Why long-run perfect competition illustrates efficiency
[chain]
short-run supernormal profits attract free entry
market supply rises, price falls until AR = minimum AC
each firm produces where **P = AR = MR = MC = min AC**
P = MC → allocative efficiency (last unit valued at exactly its resource cost)
production at min AC → productive efficiency
no deadweight loss; consumer + producer surplus maximised
[/chain]
[diagram:pc {"profit":"normal"} Long-run equilibrium in perfect competition: P = MC at minimum AC]
Because entry, exit and price-taking force this outcome in every market, the model is the benchmark for efficient allocation in a free market economy.
## What prevents efficiency being achieved
- **Market power** — real markets have differentiation, scale economies and entry barriers; firms price above MC (monopoly/oligopoly) → allocative inefficiency and X-inefficiency.
- **Externalities** — even competitive markets over-produce goods with external costs and under-produce those with external benefits: private optimum ≠ social optimum.
- **Public goods** — non-excludability means free-riding: no market forms at all.
- **Merit/demerit goods and information failure** — consumers misjudge private benefits.
- **Large indivisible investments** — perfect competition cannot fund industries needing massive capital (natural monopoly conditions).
Government can respond with regulation, taxation/subsidies, or provision aimed at productive and allocative efficiency.
[eval]
- Allocative/productive efficiency are **theoretical constructs** resting on precise marginal calculations that neither firms nor regulators can actually observe.
- The model's assumptions (homogeneity, perfect information, free entry) never hold fully — the benchmark is unattainable rather than merely violated.
- Intervention does not guarantee improvement: **government failure** (measurement problems, administrative cost, capture) can leave allocation worse.
- Perfect competition is also only *statically* efficient — with no supernormal profit, dynamic efficiency (innovation) may be weaker than under imperfect competition.
[/eval]
[verdict]
Long-run perfect competition earns its role as the efficiency benchmark, but real-world market failures make it unachievable, and neither markets nor governments deliver it perfectly — the practical question is always which imperfection is less costly.
[/verdict]
`,

"s24a-q3": `
[def]
An **indifference curve** shows combinations of two goods yielding equal utility; the **budget line** shows affordable combinations. A price *rise* pivots the budget line inward. The total price effect splits into a **substitution effect** (relative price change, always negative for a price rise — buy less) and an **income effect** (lower real purchasing power — buy less if normal, more if inferior).
[/def]
## Normal good
[chain]
price of X rises → budget line pivots inward
substitution effect: X relatively dearer → buy less X (a→b along the original IC, via the compensated budget line)
income effect: real income lower, X normal → buy less X again (b→c)
both effects reduce demand — quantity falls substantially
[/chain]
[diagram:indifference {"kind":"normal"} Normal good (shown for a price fall — reverse the arrows for a rise): substitution and income effects reinforce]
## Giffen good
[chain]
price of X rises → substitution effect still says buy less X
but X is a strongly inferior staple absorbing much of the budget
lower real income → buy **more** X (income effect positive for a price rise)
income effect outweighs substitution → quantity demanded **rises**
upward-sloping demand curve
[/chain]
[diagram:indifference {"kind":"giffen"} Giffen good: the perverse income effect dominates the substitution effect]
## Assessment of the difference
[eval]
- The two goods differ **only in the income effect's direction and size** — the substitution effect works identically in both.
- The *extent* of the difference depends on the marginal rate of substitution (curvature of the ICs), the share of the budget spent on the good (bigger share → bigger income effect), and the resulting price elasticity of demand.
- Giffen behaviour requires extreme conditions — a staple with no close substitutes dominating a poor consumer's budget; documented cases are rare, so for almost all real goods the "difference" is one of degree (weaker demand response for inferior goods), not direction.
[/eval]
[verdict]
Analytically the contrast is stark — demand falls for the normal good, rises for the Giffen good. Practically, Giffen goods are a theoretical curiosity: for the vast majority of goods a price rise cuts demand, differing only in magnitude.
[/verdict]
`,

"s24a-q4": `
[def]
**Economic growth** — a rise in real GDP; *actual* growth uses spare capacity, *potential* growth expands capacity itself (LRAS/PPC).
[/def]
## The case for the argument
[chain]
G is a component of AD = C + I + G + (X−M)
extra government spending raises AD directly
the **multiplier** amplifies it: income → consumption → further income
with spare capacity, real output and employment rise
[/chain]
Spending on infrastructure, education and research also raises *potential* growth: better capital and skills shift LRAS right — growth today and tomorrow.
[diagram:keynesianCross {"kind":"multiplier"} Higher G raises equilibrium income by a multiple]
## Why "spend more, it's good for the country" does not follow automatically
[eval]
- **Capacity constraint**: with little spare capacity, extra spending raises prices, not output — demand-pull inflation; and sucks in imports, worsening the balance of payments and long-run competitiveness.
- **What the money buys matters**: transfers and current consumption raise AD once; only investment-type spending (capital, education, skills, technology, access to finance/FDI) raises potential output. Growth also depends on the workforce and resources available to combine with the spending.
- **Financing**: higher borrowing may raise interest rates and crowd out private investment; higher taxes cut C and incentives — the *net* AD effect can be small.
- **Growth ≠ good for the country automatically**: it may bring inequality, environmental degradation and over-consumption of scarce resources; GDP growth is quantitative, welfare is not.
- Government failure: projects chosen politically, waste, poor timing (lags mean stimulus can arrive pro-cyclically).
[/eval]
[verdict]
Increased government spending *can* cause growth — powerfully so in a recession and durably when it builds capacity. But the argument's "therefore" fails: the effect depends on spare capacity, the type of spending, and how it is financed, and growth itself is not unconditionally "good". Agree only with heavy qualification.
[/verdict]
`,

"s24a-q5": `
[def]
The **standard of living** — the material wellbeing of a population: real income per head plus non-material elements (health, education, working conditions, environment). National income statistics (GDP/GNI/NNI per capita) are the standard proxy. High- and low-income countries are distinguished by GNI per capita (World Bank bands).
[/def]
## What national income statistics can do
[chain]
real GNI per capita measures average command over goods and services
converted at PPP rates, it allows cross-country comparison of real purchasing power
strongly correlated with health, education and other welfare outcomes
readily available, regularly updated, internationally standardised
[/chain]
## Why low-vs-high income comparison is especially problematic
[eval]
- **Subsistence and informal sectors** — a large share of low-income countries' output is unrecorded (own-grown food, informal work) → their income is *understated*, exaggerating the gap.
- **Data collection** is weaker in poor countries — wide error margins.
- **Exchange-rate conversion** understates poor countries badly (non-traded services are cheap); PPP helps but PPP indices are themselves estimates.
- **Distribution** — averages hide inequality; a high mean with extreme concentration can mean widespread poverty.
- **Composition and context** — climate (heating needs), culture, leisure, home production, and what output *is* (investment vs consumption vs defence) differ systematically between rich and poor countries.
- Non-material welfare (life expectancy, literacy, freedom, environment) is not captured at all.
[/eval]
## Alternatives / complements
HDI (income + health + education), MPI (breadth of deprivation), MEW, and specific social indicators give a fuller comparison; the income statistic is best used alongside them.
[verdict]
National income statistics are a useful *starting point* — the correlation between income and welfare is real — but for low-vs-high income comparison the systematic biases (informal economies, conversion, distribution) are at their worst precisely there. Use real GNI per capita at PPP, and treat differences as indicative only, supplemented by composite indicators.
[/verdict]
`,

"s24b-q1": `
## (a) Internal economies of scale [3]
[def]
**Internal economies of scale** — a reduction in long-run average cost as the *firm itself* increases its output.
[/def]
[app]
From the information: **technical economies** — better electrode design, battery assembly and chemistry allowing more efficient use of capital and labour as production expands; or **purchasing economies** — bulk-buying raw materials and capital equipment for battery production.
[/app]
## (b) Minimum efficient scale and Table 1.1 [3]
[def]
**MES** — the first level of output on the LRAC curve at which further output no longer reduces average cost.
[/def]
[app]
Technology A: average cost still falling at 10m kwh (115→105→98→97) — MES **not** clearly reached (though nearly flat by 4–10m). Technology B: cost constant at $80 from 4m kwh (90→80→80) — MES **has** been reached at about 4m kwh.
[/app]
## (c) Impact on the ICE labour market in southern Germany [6]
[chain]
demand for labour is derived from demand for the product
ICE production ends → demand for ICE engineering skills collapses
labour demand curve shifts left
wages fall and employment falls — **structural/occupational unemployment**
workers highly specialised and geographically concentrated → immobility worsens it; retraining needed
[/chain]
[diagram:sd {"dShift":"left","xlab":"Employment of ICE workers","ylab":"Wage rate","dLabel":"D","sLabel":"S"} Leftward shift of labour demand: wages and employment both fall]
## (d) Macroeconomic effects for Saudi Arabia and Singapore [8]
**Saudi Arabia** (45% of GNI from oil exports):
[chain]
EV switch cuts world oil demand
exports fall → (X−M) falls → AD falls
output and government revenue fall; multiplier effects follow
government may raise G to offset, or restrict supply to hold up the oil price — final X−M effect indeterminate
[/chain]
**Singapore** (fuel duty ≈ 17% of petrol price):
[chain]
petrol/diesel sales fall → indirect tax receipts fall
budget position worsens unless spending is cut or other taxes raised (e.g. on electricity or incomes)
pattern of consumption shifts toward EVs and electricity
[/chain]
[eval]
- Saudi Arabia: severity depends on finding **alternative export/tax bases** (diversification — tourism, petrochemicals) and on OPEC supply strategy.
- Singapore: effect depends on **how EV electricity is generated** (if from oil, some demand persists) and on substitute revenue instruments (road pricing, EV taxes) — its diversified economy makes the shock far smaller than Saudi Arabia's.
[/eval]
`,

"s24b-q2": `
[def]
**Market failure** — the free market fails to allocate resources efficiently: at the margin MSB ≠ MSC, so total social welfare is not maximised. It can involve allocative inefficiency (wrong quantities — externalities, public goods, market power), productive inefficiency (output not at minimum cost), or information failure.
[/def]
Meaning illustrated with a negative production externality — firms count only private costs, so market output exceeds the social optimum:
[diagram:externality {"type":"negProd"} Market failure: MSC > MPC → over-production at Qm and a deadweight welfare loss]
## Policy 1: indirect taxation (for negative externalities)
[chain]
tax per unit ≈ MEC imposed on producers
MPC shifts up toward MSC
price rises, output falls toward Q*
externality internalised; welfare loss removed
[/chain]
[diagram:tax {} An indirect tax shifts supply up; output falls toward the social optimum]
## Policy 2: subsidy (for positive externalities / merit goods)
[chain]
positive externality → MSB > MPB → under-consumption
subsidy lowers producers' costs / consumer price
supply shifts down, price falls, output rises toward the social optimum
[/chain]
[diagram:subsidy {} A subsidy expands output of the under-provided good]
## Evaluation
[eval]
- **Measurement**: the precise value of MEC/MEB is unknowable — the tax/subsidy may be set at the wrong size, correcting imperfectly or over-correcting (government failure).
- **Subsidies are costly** — an opportunity cost of public funds requiring a value judgement against other uses; they are also politically hard to withdraw.
- **PED matters** for taxes: inelastic demand → revenue but little quantity change; effects can take a long time where contracts/production processes are long.
- Alternatives (regulation, permits, direct provision, advertising/information) may suit particular goods better; advertising is costly and its persuasive effect uncertain; direct provision risks state inefficiency.
- Intervention *can* reduce inefficiency, but the **net** effect is not always positive — administration costs and distortions must be netted off.
[/eval]
[verdict]
Both taxes and subsidies can move output toward the social optimum and are the natural price-mechanism corrections. Their success is a matter of calibration and context; the case for intervention is strongest where the externality is large and measurable, weakest where information problems make government failure likely.
[/verdict]
`,

"s24b-q3": `
[def]
**Supernormal (excess) profit** — profit above normal profit, where **normal profit** (the return just sufficient to keep the entrepreneur in the industry) is included in average cost. A firm therefore *continues to exist* in the long run whenever AR ≥ AC — supernormal profit is not required for survival, by definition.
[/def]
## Perfect competition
[chain]
short run: demand rises → price above AC → supernormal profit
free entry → supply rises → price falls
long run: AR = min AC — **normal profit only**
firms continue to exist indefinitely on normal profit
[/chain]
[diagram:pc {"profit":"super"} Short-run supernormal profit in perfect competition — transitory, competed away by entry]
[diagram:pc {"profit":"normal"} Long-run equilibrium: existence with only normal profit]
SNP in perfect competition is transitory and outside the firm's control; existence never depends on it. (Short-run survival tolerates even *losses* while AR ≥ AVC.)
## Monopoly
[chain]
barriers to entry block the competitive erosion
profit-maximising at MC = MR yields persistent supernormal profit
but persistence is an *ability*, not a necessity
a monopolist earning only normal profit (AR tangent to AC) still continues
[/chain]
[diagram:monopoly {"profit":true} Monopoly can sustain supernormal profit in the long run — but does not need it to survive]
## Evaluation
[eval]
- SNP has *functions* beyond survival: it funds **dynamic efficiency** (R&D, better techniques) — arguably necessary for long-run competitiveness even if not for existence.
- A monopolist may deliberately forgo SNP — sales-revenue maximisation, limit pricing to deter entry, regulated prices, or natural-monopoly cost structures where SNP may not be earned at all.
- In perfect competition, the *prospect* of short-run SNP is the signal driving entry/exit — necessary for the market mechanism, not for any single firm's existence.
- Loss-making firms exit in the long run: the true survival condition is normal profit (AR ≥ AC), in both structures.
[/eval]
[verdict]
Supernormal profit is never *necessary* for continued existence in either structure — normal profit suffices, and that is precisely what perfect competition delivers in the long run. It is better seen as: transitory signal in perfect competition, sustainable option (and innovation fund) in monopoly.
[/verdict]
`,

"s24b-q4": `
[def]
The 2022 inflation was **cost-push/imported**: pandemic and war disrupted supply, shifting AS left. The policy mix here is contradictory on its face — a **fiscal expansion** (tax cuts) alongside a **monetary contraction** (higher interest rates).
[/def]
[diagram:adas {"model":"keynesian","shift":"as-left"} The initial problem: supply disruption raises the price level and lowers output]
## The tax cuts
[chain]
lower taxes raise disposable income / retained profits
consumption and investment rise → AD shifts right
with supply constrained, extra demand feeds mainly into prices
inflation *worsens* — the fiscal arm pulls against the inflation objective
[/chain]
(Possible defence: cuts in *indirect* taxes lower costs/prices directly, and corporate tax cuts could eventually expand supply — but income-tax cuts are demand stimulus.)
## The higher interest rates
[chain]
borrowing dearer, saving more rewarded
consumption (especially credit-financed) and investment fall
exchange rate appreciates → import prices fall — directly attacks imported inflation
AD growth slows; inflation pressure eases
[/chain]
## Evaluation
[eval]
- The two policies **work against each other**: the net effect on AD (and hence on inflation) depends on relative sizes — the government cannot fine-tune knowing neither multiplier precisely.
- Both act on **demand**, while the stated cause is **supply** disruption: even the coherent (monetary) arm reduces inflation only by creating slack — high output/unemployment cost per point of disinflation; it cannot restore lost supply.
- **Time lags** (interest rates 12–24 months) mean effects may arrive after the supply shock has passed, destabilising rather than stabilising.
- **Expectations** matter: contradictory signals undermine credibility, making inflation expectations — and hence wage claims — harder to anchor.
- Higher rates raise mortgage and debt-service costs (briefly *measured* inflation may even rise) and depress long-run investment; the appreciation harms exporters.
[/eval]
[verdict]
The mix is poorly designed for inflation control: monetary tightening pulls the right way but at real cost, while tax cuts push inflation up. Unless the tax cuts were narrowly supply-targeted, the government's ability to control this largely cost-push inflation is weak — the coherent alternative was monetary restraint plus supply-side repair, with fiscal policy at most neutral.
[/verdict]
`,

"s24b-q5": `
[def]
**Globalisation** — the growth of worldwide trade links: flows of goods, services, capital and people, with production processes subdivided across countries (phones, cars, garments). A **low-income country** — GNI per capita below the World Bank threshold. **Standard of living** — material (real GNI per head and what it purchases) plus non-material (health, education, working conditions).
[/def]
## Positive impacts
[chain]
FDI, aid and commercial finance fund resource extraction and manufacturing
injection into the circular flow → multiplier raises incomes
employment created; wages typically above local alternatives
export revenues fund imports of capital goods and essentials
technology and skills transfer raise productivity
potential growth: PPC shifts outward; tax base funds health and education
[/chain]
[diagram:ppc {"shift":"out"} Investment and technology transfer raise long-run productive capacity]
## Negative impacts
[eval]
- **Indigenous industry destroyed** by large-scale competition — job losses may exceed jobs created.
- An MNC may become a **local monopoly**, exploiting consumers with higher prices and lower output.
- **Transfer pricing** shifts profits to tax havens, gutting the tax base that should fund education and health.
- Jobs created may be **low-skilled**, with senior roles filled by expatriates — little human-capital gain.
- **Resource exploitation** can ignore local customs and environments (destruction of sacred sites, forced displacement).
- Exposure to global shocks and volatile capital; private creditors resist debt relief when trouble hits (e.g. Sri Lanka).
- Gains are unevenly distributed — GNI can rise while most living standards stagnate.
[/eval]
[verdict]
Globalisation offers a low-income country the fastest available route to higher living standards — capital, technology and market access it cannot generate internally — and the East Asian record shows the potential. But the outcome is conditional, not automatic: it depends on the type of activity (manufacturing with linkages vs enclave extraction), the state's bargaining power and tax enforcement, and policies that spread the gains. The likely impact is positive on average, with serious distributional and environmental caveats.
[/verdict]
`

});
