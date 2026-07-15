/* Notes: 8.1 – 8.3 */
window.NOTES = window.NOTES || [];
const N8 = [

{ id: "8.1.1", title: "Policy measures to correct market failure: application and effectiveness", tags: ["indirect tax", "subsidy", "price controls", "quota", "regulation", "pollution permits", "property rights", "nationalisation", "privatisation", "nudge", "direct provision"], body: `
Each tool targets a wedge between private and social costs/benefits. Effectiveness always turns on **information** (can the government measure the externality?), **incentives**, and **side-effects**.
## Indirect taxes (specific and ad valorem)
[chain]
tax imposed on the sale of a good with external costs (Pigouvian tax)
increases the firm's cost of production, shifting supply upward — parallel for a specific tax, pivoting for ad valorem
moves MPC closer to MSC
Q decreases, P increases
reduces over-production and welfare loss; allocative efficiency increases
[/chain]
[diagram:tax {} Specific indirect tax: supply shifts up by the tax; incidence shared between consumers and producers]
[eval]
- **Size of the tax matters** — government may not measure MEC accurately, leading to under- or over-taxation (government failure).
- **PED matters** — inelastic demand means little quantity response; the tax raises revenue but barely cuts the harm.
- Indirect taxes are **regressive** — they take a larger share of low incomes.
- Incidence is shared between consumers and producers according to relative elasticities.
[/eval]
## Subsidies
Mirror-image for positive externalities: payment lowers producers' costs, supply shifts down/right, price falls, output rises toward the social optimum.
[diagram:subsidy {} Subsidy: supply shifts down by the subsidy per unit; output rises, price falls]
Drawbacks: fiscal cost (opportunity cost of public funds), risk of subsidising inefficiency, hard to remove once granted.
## Price controls
Maximum price (below equilibrium) to protect consumers → shortage, queues, black markets; minimum price (above equilibrium) to protect producers or cut consumption of demerit goods → surplus.
[diagram:sd {"pCeiling":true} Maximum price set below equilibrium creates excess demand]
## Production quotas
Direct limit on quantity: certain about output, silent about who produces at least cost; licences/permits needed to enforce.
## Prohibitions and licences
Bans on the most harmful goods/activities; licences restrict who may supply (taxis, alcohol). Enforcement costs; bans can create illegal markets.
## Regulation and deregulation
Standards, limits, bans (emission limits, safety rules). Simple and certain — but blunt (no distinction by cost of compliance), needs monitoring, and firms may relocate. Regulation can also cause perverse responses, e.g. raising landfill charges may induce illegal dumping. Deregulation removes rules that entrench incumbents to raise competition/contestability.
## Direct provision
State supplies the good itself (public goods; merit goods like health, education) financed by taxation — solves free-riding, but risks over/under-supply without a price signal and X-inefficiency in state producers.
## Pollution permits
[chain]
cap total emissions
issue tradable permits up to the cap
firms with low abatement costs cut pollution and sell permits
firms with high abatement costs buy them
the cap is met at least total cost — market-based efficiency
[/chain]
Weaknesses: setting the right cap, price volatility, monitoring, and grandfathering windfalls.
## Property rights
Assigning ownership of resources (Coase) lets bargaining internalise externalities — polluter and victim negotiate compensation. Works only with clear rights, few parties, and low transaction costs.
## Nationalisation and privatisation
Nationalisation brings natural monopolies/strategic industries under public ownership to run at social optimum; risk of X-inefficiency, political interference. Privatisation transfers to private sector for profit incentives and efficiency, requiring regulation where monopoly power remains.
## Provision of information
Correcting information failure directly (labelling, campaigns, education) — respects consumer sovereignty, cheap, but slow and may be ignored.
## Behavioural insights and nudge theory
[def]
A **nudge** — altering the choice architecture (defaults, framing, prominence) to steer behaviour predictably without banning options or changing prices — e.g. opt-out pension enrolment, placing healthy food at eye level.
[/def]
Cheap and choice-preserving; effects can be modest, wear off, and raise manipulation concerns.
[eval]
- **Always compare alternatives** — regulation vs tax vs permits vs subsidised substitutes vs information; the best mix depends on measurability, enforcement capacity and market conditions.
- Every instrument risks government failure (8.1.2).
[/eval]
` },

{ id: "8.1.2", title: "Government failure in microeconomic intervention", tags: ["government failure"], body: `
[def]
**Government failure** — intervention intended to correct market failure that itself reduces welfare, leaving allocation the same or worse.
[/def]
Causes:
- **Imperfect information** — MEC/MEB cannot be measured precisely → wrong tax/subsidy size, wrong cap.
- **Unintended consequences** — taxes evaded, bans create black markets, regulation induces avoidance (e.g. illegal dumping when landfill costs rise).
- **Administrative and enforcement costs** — may exceed the welfare gain.
- **Political self-interest** — policies chosen for votes/lobbies, short electoral horizons; regulatory capture by the regulated industry.
- **Policy rigidity** — instruments persist after conditions change (subsidies that never die).
[chain]
intervention distorts incentives
resource allocation shifts, but not to the social optimum
net welfare may fall below the free-market outcome
intervention is only justified when the cure costs less than the disease
[/chain]
Consequences: wasted public funds, distorted prices, rent-seeking, and reduced efficiency — the case-by-case comparison of market failure against government failure is the heart of most policy evaluation.
` },

{ id: "8.2.1", title: "Equity versus equality", tags: ["equity", "equality"], body: `
[def]
**Equality** — everyone receives the *same* — identical incomes, treatment, or shares.
**Equity** — *fairness*: distribution according to need, effort or circumstances; a normative judgement.
[/def]
- **Horizontal equity** — identical treatment of people in identical situations (equal pay for equal work; same tax on same income).
- **Vertical equity** — appropriately *different* treatment of people in different situations (higher taxes on higher incomes; benefits to the needy).
[chain]
equal treatment of unequal people can be inequitable
e.g. a flat poll tax is perfectly equal but falls hardest on the poor
equitable policies often require unequal treatment
so equity and equality can conflict as goals
[/chain]
` },

{ id: "8.2.2", title: "Equity versus efficiency", tags: ["equity", "efficiency", "trade-off"], body: `
The classic policy trade-off:
[chain]
redistribution requires taxes and transfers
higher marginal taxes weaken incentives to work, save, invest
benefits can weaken incentives to seek work (poverty trap, 8.2.4)
output and efficiency may fall as equity rises
"the leaky bucket" — some of what is redistributed is lost on the way
[/chain]
But the trade-off is not absolute:
[eval]
- Some equity policies *raise* efficiency: educating poor children builds human capital; healthcare raises productivity; less inequality can mean more social stability and mobility.
- An efficient allocation can be built on any initial distribution (welfare economics) — efficiency does not pick a distribution for us.
- Extreme inequality can itself impair growth (limited access to credit, education).
[/eval]
` },

{ id: "8.2.3", title: "Absolute and relative poverty", tags: ["absolute poverty", "relative poverty"], body: `
[def]
**Absolute poverty** — income insufficient to meet basic needs of survival (food, shelter, clothing); measured against a fixed line, e.g. the World Bank's $2.15 a day (2022 PPP).
**Relative poverty** — income low *relative to others in the same society* — e.g. below 50–60% of median income; being poor by the standards of your own country.
[/def]
[chain]
economic growth can eliminate absolute poverty
but relative poverty persists whenever the distribution stays unequal
so relative poverty can rise even as everyone gets richer
rich countries report relative poverty; absolute poverty concentrates in low-income countries
[/chain]
The distinction matters for policy targets: growth attacks absolute poverty; only *redistribution* changes relative poverty.
` },

{ id: "8.2.4", title: "The poverty trap", tags: ["poverty trap", "unemployment trap"], body: `
[def]
The **poverty trap** — a situation where earning extra income leaves a low-income household little or no better off, because means-tested benefits are withdrawn and tax starts to be paid at the same time.
[/def]
[chain]
household earns an extra $1
income tax and social contributions take a share
means-tested benefits are simultaneously withdrawn
effective marginal tax rate can approach or exceed 100%
incentive to work more, train, or take promotion is destroyed
household stays poor — the trap
[/chain]
Remedies: taper benefit withdrawal gradually, raise tax-free allowances, in-work benefits/tax credits, universal (non-means-tested) benefits, negative income tax or UBI (8.2.5) — each with its own fiscal cost.
` },

{ id: "8.2.5", title: "Policies towards equity and equality", tags: ["negative income tax", "universal benefits", "means-tested benefits", "universal basic income"], body: `
## Negative income tax
[chain]
one integrated tax-benefit schedule
below a threshold income, the "tax" is negative — the state pays you
payments taper smoothly as earnings rise
always some gain from extra work → weakens the poverty trap
[/chain]
## Universal vs means-tested benefits
- **Universal** (child benefit, state pension for all): full take-up, no stigma, cheap to administer, no work disincentive from withdrawal — but expensive and poorly targeted (the rich receive them too).
- **Means-tested** (targeted at low incomes): cheaper, well targeted — but incomplete take-up (stigma, complexity), high administration, and benefit withdrawal creates the poverty trap.
## Universal basic income (UBI)
[def]
**UBI** — an unconditional regular cash payment to every citizen regardless of income or work status.
[/def]
[eval]
- Ends the poverty trap entirely (never withdrawn) and provides security in insecure labour markets.
- Enormous fiscal cost → higher taxes elsewhere; payments go to those who don't need them; possible reduction in labour supply; pilots show mixed results.
[/eval]
Alongside these: progressive income tax, inheritance tax, minimum wages, and in-kind provision (free education/health) all redistribute — the package, not any single tool, determines equity outcomes.
` },

{ id: "8.3.1", title: "Demand for labour as a derived demand", tags: ["derived demand", "labour demand"], body: `
[def]
**Derived demand** — labour is demanded not for its own sake but for the output it produces; demand for workers derives from demand for the product.
[/def]
[chain]
demand for the product rises
price/revenue of output rises
each worker's output is worth more to the firm
demand for labour rises
so anything shifting product demand shifts labour demand the same way
[/chain]
Example: a switch from petrol cars to EVs collapses demand for petrol-engine workers regardless of their skill — the product market drives the labour market.
` },

{ id: "8.3.2", title: "Factors affecting demand for labour", tags: ["labour demand factors"], body: `
Demand for labour in a firm or occupation depends on:
- **Demand for the product** (derived demand) — the dominant factor.
- **Productivity of labour** — output per worker; higher MP → higher demand.
- **Price of the output** — raises the money value of each worker's product (MRP = MP × MR).
- **Wage rate** — movement *along* the demand curve.
- **Price and substitutability of other factors** — cheaper machines that substitute for labour cut demand; complementary capital raises it.
- **Share of labour in total costs** — the larger the share, the more wage changes bite.
Elasticity of labour demand is higher when labour is easily substituted, product demand is elastic, labour is a large cost share, and the time period is long.
` },

{ id: "8.3.3", title: "Shifts in and movements along the labour demand curve", tags: ["labour demand shifts"], body: `
[chain]
change in the wage rate
movement *along* the demand curve (contraction/extension)
higher wage → less labour demanded, ceteris paribus
[/chain]
[chain]
change in any other determinant
*shift* of the whole demand curve
rightward: higher product price or demand, higher labour productivity, dearer substitute capital
leftward: falling product demand, automation substituting for labour
[/chain]
Since D(labour) = MRP (8.3.4), the shift factors are exactly those changing MP or MR of output.
` },

{ id: "8.3.4", title: "Marginal revenue product (MRP) theory", tags: ["MRP", "marginal revenue product", "labour demand derivation"], body: `
[def]
**Marginal revenue product of labour** — the addition to total revenue from employing one more worker: **MRP = MP × MR** (in a competitive product market, MP × price).
[/def]
[chain]
profit-maximising firm hires while MRP > marginal cost of labour (the wage)
stops where **MRP = W**
diminishing returns → MP falls as employment rises → MRP slopes down
at each wage, MRP tells the firm how many to hire
so the downward-sloping part of the MRP curve *is* the firm's demand curve for labour
[/chain]
[diagram:labour {"type":"competitive"} Labour market: demand = MRP; equilibrium wage where it meets labour supply]
Calculation: 10th worker raises output by 20 units selling at $5 → MRP = $100; hire if the wage ≤ $100.
` },

{ id: "8.3.5", title: "Factors affecting the supply of labour: wage and non-wage factors", tags: ["labour supply factors", "net advantages"], body: `
Supply of labour to a firm/occupation depends on:
**Wage factors** — the wage rate and expected earnings (including overtime, bonuses, prospects). Higher relative wages attract workers from elsewhere.
**Non-wage factors** (net advantages):
- job satisfaction, status, working conditions, safety
- hours, flexibility, job security, pensions and perks
- training required and cost of qualification (restricts entry to professions)
- location and travel
[chain]
workers weigh the whole package, not just pay
unpleasant/risky jobs need a **compensating wage differential**
occupations needing long training have low supply — wages must reward the investment in human capital
[/chain]
Elasticity of labour supply is low where skills/qualifications take years to acquire, high for unskilled work.
` },

{ id: "8.3.6", title: "Shifts in and movements along the labour supply curve", tags: ["labour supply shifts"], body: `
[chain]
change in the occupation's own wage
movement *along* the supply curve
higher wage → more workers offer themselves (extension)
[/chain]
[chain]
change in anything else
*shift* of the supply curve
rightward: better non-wage conditions, lower entry qualifications, higher unemployment elsewhere, immigration, falling wages in alternative occupations
leftward: emigration of skilled workers, tougher licensing, better pay in alternatives, demographic decline
[/chain]
Note the population-wide factors (size of working population, participation rates, migration, retirement age) shift supply to *all* occupations at once.
` },

{ id: "8.3.7", title: "Wage determination in perfect labour markets", tags: ["equilibrium wage", "competitive labour market"], body: `
In a perfectly competitive labour market — many employers and workers, homogeneous labour, perfect information, free mobility:
[chain]
market demand = sum of firms' MRP curves
market supply = workers' willingness to work at each wage
equilibrium wage W* where demand = supply
each firm is a wage taker: faces perfectly elastic labour supply at W*
firm hires where MRP = W*
[/chain]
[diagram:labour {"type":"competitive"} Competitive labour market equilibrium]
Excess supply (unemployment at that wage) pushes wages down; excess demand (vacancies) bids them up — the wage clears the market.
` },

{ id: "8.3.8", title: "Wage determination in imperfect labour markets: unions, minimum wage, monopsony", tags: ["trade union", "minimum wage", "monopsony", "imperfect labour market"], body: `
## Trade union in a competitive market
[chain]
union negotiates wage above equilibrium (W(u) > W*)
employment demanded falls along MRP
labour supplied at that wage exceeds demand
excess supply — unemployment among members possible
[/chain]
[diagram:labour {"type":"union"} Union wage above equilibrium: employment falls, excess supply of labour]
Employment need not fall if the union raises productivity (training, morale) shifting MRP right, or if labour demand is inelastic; unions may also bargain over employment as well as wages.
## National minimum wage
Same diagram with the floor set by government: raises pay of the low-paid who keep jobs, risks unemployment where demand is elastic.
[diagram:labour {"type":"minwage"} National minimum wage in a competitive labour market]
## Monopsony employer
[def]
**Monopsony** — a single (dominant) buyer of labour. To hire an extra worker it must raise the wage for *all* workers, so the marginal cost of labour (MCL) lies above the supply (ACL) curve.
[/def]
[chain]
monopsonist hires where MCL = MRP
pays the wage on the supply curve at that employment
both wage and employment below the competitive outcome
workers exploited: paid less than their MRP
[/chain]
[diagram:labour {"type":"monopsony"} Monopsony: hire where MCL = MRP, pay Wm off the supply curve — Wm < Wc, Lm < Lc]
**Key twist:** in monopsony a minimum wage (or union wage) set between Wm and Wc can *raise both* wages and employment — the floor makes MCL flat up to the floor level, removing the disincentive to hire.
[diagram:labour {"type":"monopsonyMin"} Minimum wage imposed on a monopsony: employment rises toward the competitive level]
` },

{ id: "8.3.9", title: "Wage differentials", tags: ["wage differentials"], body: `
Why do wages differ between occupations and people? Market forces:
[chain]
each occupation has its own demand (MRP) and supply
high MRP (high productivity or valuable output) + low supply (scarce skills, long training) → high wage — surgeons, executives
low MRP + abundant supply → low wage — unskilled routine work
differentials persist because supply cannot quickly move between occupations
[/chain]
Additional causes:
- **Compensating differentials** — pay premia for danger, unsocial hours, unpleasantness.
- **Human capital** — education/training raise MRP and restrict supply.
- **Labour immobility** — geographical and occupational (9.3.6) sustains regional and skill differentials.
- **Market imperfections** — unions, monopsony power, discrimination, public-sector pay setting.
- Non-pecuniary attractions allow lower pay (arts, charity work).
` },

{ id: "8.3.10", title: "Transfer earnings and economic rent", tags: ["transfer earnings", "economic rent"], body: `
[def]
**Transfer earnings** — the minimum payment needed to keep a factor (worker) in its present use — its supply price / opportunity cost (best alternative wage).
**Economic rent** — any payment above transfer earnings: actual earnings − transfer earnings.
[/def]
[diagram:rent {} Area under the supply curve = transfer earnings; area between supply curve and wage = economic rent]
[chain]
the supply curve shows each worker's minimum acceptable wage
workers below the equilibrium wage on that curve are paid more than their minimum
that surplus is economic rent
the steeper (more inelastic) supply is, the larger the share of rent
[/chain]
Determinants: with perfectly elastic supply (unskilled labour, many alternatives) earnings are almost all transfer earnings; with perfectly inelastic supply (unique talent — star athletes) earnings are almost all rent. Elasticity of supply is the key factor.
` }

];
N8.forEach(n => NOTES.push(n));
