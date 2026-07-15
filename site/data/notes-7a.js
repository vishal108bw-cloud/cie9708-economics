/* Notes: 7.1 – 7.4 */
window.NOTES = window.NOTES || [];
const N7A = [

{ id: "7.1.1", title: "Total utility and marginal utility", tags: ["utility", "total utility", "marginal utility"], body: `
[def]
**Total utility (TU)** — the overall satisfaction a consumer gains from consuming a given quantity of a good.
**Marginal utility (MU)** — the *extra* satisfaction from consuming one more unit: MU = ΔTU ÷ ΔQ.
[/def]
Utility is measured in notional units ("utils") purely to allow comparison — the numbers have no absolute meaning.
[chain]
consume successive units of a good
each unit adds to total utility
the *addition* per unit is the marginal utility
TU is maximised where MU = 0 — beyond that, MU is negative and TU falls
[/chain]
Calculation: given a TU schedule, MU of the nth unit = TU(n) − TU(n−1); given MU values, TU = the running sum of MU.
` },

{ id: "7.1.2", title: "Diminishing marginal utility", tags: ["diminishing marginal utility"], body: `
[def]
The **law of diminishing marginal utility**: as consumption of a good rises over a period, the extra satisfaction from each additional unit eventually falls.
[/def]
[chain]
first units satisfy the most urgent wants
later units meet less urgent wants
so MU declines as quantity consumed rises
consumer will only buy extra units at lower prices
[/chain]
This is the utility-theory foundation of the downward-sloping demand curve: willingness to pay for a unit reflects its MU, and MU falls with quantity.
[eval]
- Holds *ceteris paribus* over one time period — spacing consumption out can reset MU.
- Some goods (collections, addiction) may show rising MU over some range.
[/eval]
` },

{ id: "7.1.3", title: "Equi-marginal principle", tags: ["equi-marginal principle", "consumer equilibrium"], body: `
[def]
A consumer maximises total utility from a limited budget when the marginal utility per unit of money spent is equal across all goods: **MUa/Pa = MUb/Pb = … for all goods**.
[/def]
[chain]
suppose MUa/Pa > MUb/Pb
the last dollar spent on A yields more satisfaction than the last dollar on B
reallocate spending from B to A
MUa falls (diminishing MU) and MUb rises
process continues until the ratios are equal — no further gain possible
[/chain]
At that point the consumer is in equilibrium: no reallocation of the budget can raise total utility.
` },

{ id: "7.1.4", title: "Derivation of an individual demand curve", tags: ["demand curve derivation", "marginal utility"], body: `
A rational consumer buys extra units up to the point where the price equals the marginal utility (measured in money) of the last unit: **P = MU**.
[chain]
at price P₁ the consumer buys Q₁, where MU = P₁
price falls to P₂
the old quantity now has MU > P — buying more adds net satisfaction
consumption expands until MU falls to P₂, at quantity Q₂
lower price → higher quantity demanded at every step
[/chain]
[diagram:mu {} The MU curve, read against price, is the individual's demand curve]
Because the MU curve slopes downward (diminishing MU), the price–quantity pairs it generates trace out a downward-sloping individual demand curve. Horizontal summation of individual curves gives market demand.
` },

{ id: "7.1.5", title: "Limitations of marginal utility theory and rational behaviour", tags: ["limitations", "rationality", "behavioural"], body: `
Marginal utility theory assumes a consumer who is rational (maximises utility), has perfect information, and can measure satisfaction cardinally. Each assumption is questionable.
[eval]
- **Utility is not measurable** — no objective units; interpersonal comparison is impossible.
- **Consumers are not consistently rational** — habit, impulse buying, brand loyalty and advertising drive choices; behavioural economics documents systematic biases (herd behaviour, loss aversion, inertia).
- **Imperfect information** — consumers often cannot judge quality or compare alternatives accurately.
- **Interdependent utility** — satisfaction can depend on what others consume (fashion, status goods), violating the independent-preferences assumption.
- Struggles with goods bought rarely (houses) or jointly (bundles), where marginal adjustment is unrealistic.
[/eval]
Despite this, the theory survives as an explanation of the *tendency* behind downward-sloping demand rather than a literal description of choice.
` },

{ id: "7.2.1", title: "Indifference curves and budget lines", tags: ["indifference curve", "budget line"], body: `
[def]
**Indifference curve (IC)** — a curve showing all combinations of two goods giving the consumer the same total utility; the consumer is *indifferent* between points on it.
**Budget line** — all combinations of the two goods the consumer can just afford with a given income at given prices.
[/def]
Properties of ICs: downward-sloping (giving up some Y needs more X to stay equally satisfied), convex to the origin (diminishing marginal rate of substitution), cannot cross, and higher curves = higher utility.
[chain]
consumer wants the highest attainable IC
spending is constrained to the budget line
equilibrium where the budget line is tangent to an IC
at tangency: MRS = Px/Py
[/chain]
The budget line's slope is the price ratio Px/Py; its intercepts are income ÷ price of each good.
` },

{ id: "7.2.2", title: "Causes of a shift in the budget line", tags: ["budget line shift", "income change", "price change"], body: `
[chain]
**income changes** (prices constant)
both intercepts change in proportion
budget line shifts parallel — out for a rise, in for a fall
[/chain]
[chain]
**one price changes** (income, other price constant)
only that good's intercept moves
budget line *pivots* around the other intercept
a fall in Px pivots the line outward along the X-axis — more X affordable at every level of Y
[/chain]
A change in *both* prices in the same proportion is equivalent to an income change (parallel shift). The pivot case is what generates the price-effect analysis in 7.2.3.
` },

{ id: "7.2.3", title: "Income, substitution and price effects: normal, inferior and Giffen goods", tags: ["income effect", "substitution effect", "giffen good", "inferior good"], body: `
A price fall has two conceptually separate effects, which together make the total **price effect**:
[def]
**Substitution effect** — the good is now relatively cheaper, so the consumer switches towards it (always positive for a price fall).
**Income effect** — real purchasing power has risen; the consumer buys more of the good if it is normal, less if it is inferior.
[/def]
The split is shown by a compensated budget line — parallel to the new prices but tangent to the *original* indifference curve.
[diagram:indifference {"kind":"normal"} Normal good: substitution (a→b) and income (b→c) effects reinforce each other]
[diagram:indifference {"kind":"inferior"} Inferior good: negative income effect partly offsets substitution — demand still rises]
[diagram:indifference {"kind":"giffen"} Giffen good: negative income effect outweighs substitution — demand falls when price falls]
- **Normal good**: both effects positive → demand curve clearly downward-sloping.
- **Inferior good**: income effect negative but smaller than substitution → demand still rises as price falls.
- **Giffen good**: an extreme inferior good (a staple absorbing a large share of a poor household's budget) where the negative income effect dominates → quantity demanded *falls* when price falls, an upward-sloping demand curve.
` },

{ id: "7.2.4", title: "Limitations of the model of indifference curves", tags: ["limitations", "indifference curve"], body: `
[eval]
- Only handles **two goods** at a time — real budgets cover thousands; "all other goods" bundles are a fudge.
- Assumes the consumer can **rank all combinations consistently** — in practice preferences can be incomplete, unstable or intransitive.
- ICs cannot be **observed or measured**; the curves are hypothetical constructs.
- Assumes **divisibility** — many goods come in lumpy units (cars, houses), so smooth tangency points may not exist.
- Ignores behavioural realities: habit, advertising, imperfect information, and decisions made under uncertainty.
[/eval]
Its advantage over marginal utility theory is that it needs only *ordinal* ranking (better/worse), not cardinal measurement — but the rationality and information assumptions remain.
` },

{ id: "7.3.1", title: "Definitions of productive and allocative efficiency", tags: ["productive efficiency", "allocative efficiency"], body: `
[def]
**Productive efficiency** — output is produced at the lowest possible cost: no resources are wasted.
**Allocative efficiency** — resources are allocated to produce the combination of goods and services most valued by consumers, maximising total social welfare.
[/def]
[chain]
economic efficiency
scarce resources used in the best possible way
split into two ideas
*productive*: producing things at least cost
*allocative*: producing the right things in the right amounts
[/chain]
Both are static, short-run concepts — they describe the best use of today's resources with today's technology (contrast dynamic efficiency, 7.3.4).
` },

{ id: "7.3.2", title: "Conditions for productive and allocative efficiency", tags: ["efficiency conditions", "P=MC", "minimum AC"], body: `
[chain]
**productive efficiency**
firm produces at the minimum point of its (long-run) AC curve
at that point MC = AC
for the economy: production is *on* the PPC — no idle or misused resources
[/chain]
[chain]
**allocative efficiency**
price measures the value consumers place on the last unit
marginal cost measures the resources given up to make it
efficient where **P = MC**
if P > MC society values extra output more than it costs — produce more; if P < MC, produce less
[/chain]
At P = MC the sum of consumer and producer surplus is maximised — there is no deadweight welfare loss. In efficiency answers it is often useful to explain *why other points are not efficient*: producing where P ≠ MC means some mutually beneficial trades are missed or wasteful ones made.
` },

{ id: "7.3.3", title: "Pareto optimality", tags: ["pareto optimality", "pareto efficiency"], body: `
[def]
An allocation is **Pareto optimal** when it is impossible to make one person better off without making someone else worse off.
[/def]
[chain]
if someone could gain with no one losing
the current allocation wastes potential welfare
reallocate until no such improvement remains
that end-point is Pareto optimal
[/chain]
Requires efficiency in production (on the PPC), in consumption (goods to those valuing them most) and in the output mix (P = MC in every market) simultaneously.
[eval]
- Says nothing about **equity** — a distribution where one person owns everything can be Pareto optimal.
- Many Pareto-optimal allocations exist; the concept cannot choose among them.
- Real policy changes almost always create losers, so the criterion is rarely decisive in practice.
[/eval]
` },

{ id: "7.3.4", title: "Dynamic efficiency", tags: ["dynamic efficiency", "innovation"], body: `
[def]
**Dynamic efficiency** — improvement in productive or allocative efficiency *over time*, through investment, innovation, and the development of new products and processes.
[/def]
[chain]
firms earn supernormal profits
profits reinvested into R&D and new capital
better products and lower unit costs in the long run
LRAC curve shifts downward over time
[/chain]
Allocative and productive efficiency are short-run (static) concepts; dynamic efficiency is the long-run counterpart. There is a tension between them: perfectly competitive markets are statically efficient but may lack the retained profits to fund innovation, while a monopoly's supernormal profit can finance R&D — the Schumpeterian defence of market power.
` },

{ id: "7.3.5", title: "Definition of market failure", tags: ["market failure definition"], body: `
[def]
**Market failure** — the free market fails to allocate resources efficiently, so the market outcome does not maximise total social welfare.
[/def]
[chain]
free market fails to allocate resources efficiently
loss of economic welfare
allocative inefficiency
resources not allocated in a way that maximises total social welfare
at the margin, MSC ≠ MSB
[/chain]
Failure can be *complete* (a market does not exist at all — pure public goods) or *partial* (a market exists but produces the wrong quantity or at the wrong price).
` },

{ id: "7.3.6", title: "Reasons for market failure", tags: ["causes of market failure", "externalities", "public goods", "information failure", "market power"], body: `
The main sources, each breaking one of the conditions for efficient allocation:
- **Externalities** — costs or benefits fall on third parties, so private and social costs/benefits diverge (MPC ≠ MSC or MPB ≠ MSB) → over/under-production.
- **Public goods** — non-rival and non-excludable, so free-riding means the market under-provides or fails to provide at all.
- **Merit and demerit goods** — imperfect information causes under-consumption (education, healthcare) or over-consumption (tobacco).
- **Information failure and asymmetric information** — one side of a transaction knows more, distorting choices (see 7.4.6).
- **Market power** — monopoly restricts output below the efficient level and raises price above MC.
- **Factor immobility** — labour/capital cannot move to their best use, leaving structural unemployment and unused capacity.
- **Inequitable income distribution** — the market's allocation may be efficient yet socially unacceptable; demand reflects ability to pay, not need.
` },

{ id: "7.4.1", title: "Social costs: private costs plus external costs", tags: ["social cost", "MSC", "MPC", "MEC", "external cost"], body: `
[def]
**Social cost (SC) = private cost (PC) + external cost (EC).**
At the margin: **MSC = MPC + MEC**.
[/def]
- **Private costs** — costs paid by the decision-maker (a firm's wages, materials, energy; a driver's fuel).
- **External costs** — costs imposed on third parties with no compensation (pollution, congestion, noise).
- **Marginal** versions measure the addition to each from one more unit of output/consumption.
Calculation is direct arithmetic: if MPC of a unit is $10 and it imposes $4 of pollution damage, MSC = $14. If no externality exists, MEC = 0 and MSC = MPC.
` },

{ id: "7.4.2", title: "Social benefits: private benefits plus external benefits", tags: ["social benefit", "MSB", "MPB", "MEB", "external benefit"], body: `
[def]
**Social benefit (SB) = private benefit (PB) + external benefit (EB).**
At the margin: **MSB = MPB + MEB**.
[/def]
- **Private benefits** — gains to the decision-maker (satisfaction from consumption; a firm's revenue).
- **External benefits** — gains to third parties (a vaccinated person protects others; a trained worker raises other firms' productivity).
Calculation mirrors 7.4.1: MPB $20 per unit plus MEB $5 gives MSB $25. With no externality, MSB = MPB — the demand curve then measures social as well as private benefit.
` },

{ id: "7.4.3", title: "Positive and negative externalities", tags: ["positive externality", "negative externality", "third party"], body: `
[def]
An **externality** is a cost or benefit from production or consumption that falls on third parties not involved in the transaction, and which is not reflected in the market price.
**Negative externality** — external cost (MSC > MPC, or MSB < MPB).
**Positive externality** — external benefit (MSB > MPB, or MSC < MPC).
[/def]
[chain]
decision-makers weigh only private costs and benefits
external effects ignored in their choice
market price fails to signal the full social cost/benefit
equilibrium quantity differs from the social optimum
market failure
[/chain]
` },

{ id: "7.4.4", title: "Externalities of consumption and production", tags: ["production externality", "consumption externality", "MSC MPC diagram"], body: `
Four cases, defined by *where* the externality arises and its sign:
| Case | Divergence | Market outcome |
| Negative production (factory pollution) | MSC > MPC | over-production |
| Positive production (bee-keeping aids orchards) | MSC < MPC | under-production |
| Negative consumption (smoking, congestion) | MPB > MSB | over-consumption |
| Positive consumption (vaccination, education) | MSB > MPB | under-consumption |
[diagram:externality {"type":"negProd"} Negative production externality: MSC above MPC, market output Qm exceeds optimum Q*]
[diagram:externality {"type":"posCons"} Positive consumption externality: MSB above MPB, market output Qm below optimum Q*]
[chain]
e.g. production causes external costs to third parties
MPC < MSC — producers only consider private costs
market equilibrium output higher than socially optimal output
over-production and welfare loss
[/chain]
The optimum in every case is where **MSB = MSC**.
` },

{ id: "7.4.5", title: "Deadweight welfare losses from externalities", tags: ["deadweight loss", "welfare loss", "welfare triangle"], body: `
[def]
**Deadweight welfare loss (DWL)** — the loss of total social welfare from producing/consuming a quantity where MSB ≠ MSC, shown as the triangle between the MSB and MSC curves over the units between the social optimum Q* and the market output Qm.
[/def]
[chain]
negative externality: units between Q* and Qm have MSC > MSB
each such unit destroys welfare equal to the gap
summing the gaps gives the welfare-loss triangle
[/chain]
[diagram:externality {"type":"negCons"} Negative consumption externality: over-consumption creates a DWL triangle between MSC and MSB]
For a positive externality the logic runs in reverse: the units *not* produced between Qm and Q* would each have added MSB > MSC — the forgone triangle is the welfare loss from under-provision. Correcting the externality (tax, subsidy, regulation) eliminates the DWL if it moves output exactly to Q*.
` },

{ id: "7.4.6", title: "Asymmetric information and moral hazard", tags: ["asymmetric information", "moral hazard", "adverse selection"], body: `
[def]
**Asymmetric information** — one party to a transaction has more or better information than the other.
**Moral hazard** — a party protected from risk changes behaviour, taking more risk because someone else bears the cost.
[/def]
[chain]
asymmetric information (e.g. seller knows a used car's faults, buyer does not)
buyers cannot distinguish quality
they offer only an average price
good-quality sellers withdraw — *adverse selection*
market shrinks or fails ("market for lemons")
[/chain]
[chain]
moral hazard (e.g. fully insured driver)
cost of careless behaviour shifted to the insurer
incentive to take care weakens
risk and total costs rise above the efficient level
[/chain]
Both distort decisions away from those that would be made with full information — a form of information failure and hence market failure. Responses include screening, signalling (warranties, qualifications), regulation and compulsory information disclosure.
` },

{ id: "7.4.7", title: "Use of costs and benefits in analysing decisions", tags: ["cost benefit analysis", "CBA", "social appraisal"], body: `
Cost–benefit analysis (CBA) applies the social cost/benefit framework to real decisions — typically large public projects (roads, airports, dams).
[chain]
identify **all** costs and benefits — private and external
attach monetary values, including to non-marketed effects (time saved, lives, environment)
compare total social benefit with total social cost
proceed if SB > SC (and the excess beats alternatives)
[/chain]
(Knowledge of net present value is not required by the syllabus.)
[eval]
- Valuing externalities is contentious — shadow prices for life, noise or landscape are estimates and can be manipulated.
- Distribution matters: those bearing costs (locals) are often not those gaining benefits.
- Long time horizons make outcomes uncertain; forecasts of usage are frequently wrong.
[/eval]
Despite the imprecision, CBA forces decision-makers to consider third-party effects the market ignores.
` }

];
N7A.forEach(n => NOTES.push(n));
