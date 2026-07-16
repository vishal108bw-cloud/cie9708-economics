/* Model answers — 9708/41(=43) and 9708/42 May/Jun 2024 */
window.ANSWERS = window.ANSWERS || {};
Object.assign(window.ANSWERS, {

"s24a-q1": `
## (a) The Gini coefficient and its range [3]
[def]
The **Gini coefficient** is a summary measure of income inequality (occasionally wealth inequality) across a population, derived from the Lorenz curve as the area between the line of perfect equality and the Lorenz curve (A) divided by the total area beneath the equality line (A + B): **Gini = A ÷ (A + B)**. It ranges from **0 (perfect equality** — every household has the same income) **to 1 (perfect inequality** — one household has all the income), sometimes expressed as 0–100%.
[/def]
## (b) Absolute vs relative poverty [3]
[def]
**Absolute poverty** — a condition in which an individual lacks the income to obtain the basic goods needed to sustain life (food, shelter, clothing); usually expressed as income below a fixed "poverty line" per day (e.g. the World Bank's $2.15/day at PPP). It is a fixed, universal survival standard.
**Relative poverty** — income low *compared with others in the same society* (e.g. below 50–60% of median income); it is defined by social comparison and persists even as a country grows richer.
[/def]
## (c) Does Table 1.1 support the conclusion? [6]
The claim is that greater income inequality is linked to poor female/male literacy ratios and leads to greater poverty. Testing it against the data:
[app]
- **Inequality vs literacy ratio**: the data show the *opposite*. Brazil has the **highest** Gini (0.53) yet the **best** literacy ratio (1.01), while Pakistan has the **lowest** Gini (0.30) with the **worst** ratio (0.67). Higher inequality is associated with *better*, not worse, female literacy here.
- **Inequality vs poverty**: again inverted — the high-Gini countries have *lower* poverty (Brazil 0.53 → 4.2% below the line; Egypt 0.31 → 32.5%). So higher inequality is not linked to greater absolute poverty in this sample.
- **Causation**: even where a correlation existed, five data points cannot establish cause and effect — many other factors (growth, history, policy) intervene.
- **Relative poverty**: the table gives absolute-poverty percentages only, so nothing can be said about relative poverty at all.
[/app]
[verdict]
Table 1.1 does **not** support the conclusion — the observed associations actually run in the opposite direction, and even those would not prove causation. The evidence contradicts rather than confirms the claimed links.
[/verdict]
## (d) One supply-side policy and one fiscal policy for greater income equality [8]
**Fiscal policy — more progressive income tax funding targeted transfers:**
[chain]
raise marginal tax rates on higher income bands
post-tax incomes at the top fall relative to those at the bottom
the revenue funds means-tested benefits and public services (health, education) used most by the poor
the distribution of disposable income narrows → the Gini falls
[/chain]
**Supply-side policy — state investment in education and training (especially female education, which the article highlights):**
[chain]
low-income groups gain skills and qualifications
their productivity and marginal revenue product rise
access widens to higher-paid occupations; the over-supply of unskilled labour falls, raising unskilled wages
the distribution of *earned* income narrows over time — attacking the underlying cause, not just the symptom
[/chain]
[eval]
- The **fiscal route acts quickly** but may weaken incentives to work, save and invest (a Laffer-type disincentive at high rates) and can be evaded or avoided; it treats the symptom (unequal outcomes) rather than the cause.
- The **supply-side route is durable and pro-growth** — it raises equality *and* potential output — but is **slow** (a schooling generation to pay off) and costly, with a large opportunity cost and uncertain returns.
- Combining the two is most effective: the fiscal measure narrows the distribution now, while education tackles the inequality of opportunity the article stresses, so the improvement is sustained rather than dependent on continual redistribution.
- Effectiveness also depends on the **quality** of provision (poor-quality training wastes resources — government failure) and on complementary factors like labour-market access and discrimination.
[/eval]
`,

"s24a-q2": `
[def]
**Allocative efficiency** — resources are allocated to produce the combination of goods and services consumers value most, achieved where **price = marginal cost** (the value of the last unit to consumers equals the resource cost of producing it). **Productive efficiency** — output is produced at the lowest possible cost, achieved where a firm produces at the **minimum point of its average cost curve** (MC = AC).
[/def]
## Why long-run perfect competition illustrates efficiency
[chain]
short-run supernormal profits attract new firms, since entry is free
market supply rises and price falls until AR = minimum AC
each firm then produces where P = AR = MR = MC = minimum AC
P = MC delivers allocative efficiency — the last unit is valued by consumers at exactly its resource cost
production at minimum AC delivers productive efficiency — no resources are wasted
the sum of consumer and producer surplus is maximised, with no deadweight loss
[/chain]
[diagram:pc {"profit":"super"} Short-run supernormal profit (P > AC at the profit-maximising output) — the signal that draws in new entrants]
[diagram:pc {"profit":"normal"} Long-run equilibrium: entry has eliminated supernormal profit; P = MC at minimum AC — both efficiencies achieved simultaneously]
Because entry, exit and price-taking behaviour force this outcome in every perfectly competitive market, the model serves as the benchmark for efficient resource allocation in a free market.
## What prevents efficiency being achieved
- **Market power** — real markets contain product differentiation, economies of scale and entry barriers, so firms (monopoly, oligopoly, monopolistic competition) price above MC → allocative inefficiency, and may not produce at minimum AC → productive and X-inefficiency.
- **Externalities** — even a competitive market over-produces goods with external costs and under-produces those with external benefits, because private optima diverge from social optima (MSC ≠ MSB).
- **Public goods** — non-excludability causes free-riding, so no market forms at all: complete market failure.
- **Merit and demerit goods / imperfect information** — consumers misjudge private benefits, so quantities are wrong even in competitive markets.
- **Factor immobility** — labour and capital cannot move freely to their most valued use, so resources are stranded.
- **Large indivisible investment** — industries requiring huge fixed capital (natural monopoly conditions) cannot be supplied by many small competitive firms.
Government can respond with regulation, taxation, subsidies or public ownership aimed at restoring productive and allocative efficiency.
[eval]
- Allocative and productive efficiency are **theoretical constructs** resting on precise marginal calculations and cost allocations that neither firms nor regulators can actually observe.
- The model's assumptions (homogeneous product, perfect information, free entry) **never fully hold**, so the benchmark is unattainable rather than merely violated.
- Intervention does not guarantee improvement: **government failure** (measurement error, administrative cost, regulatory capture, political interference) can leave allocation worse than the imperfect market.
- Perfect competition is only *statically* efficient — with no long-run supernormal profit there are no retained earnings to fund R&D, so it may be **dynamically inefficient**; imperfect markets with supernormal profit may innovate more (the Schumpeterian defence).
[/eval]
[verdict]
Long-run perfect competition earns its role as the efficiency benchmark because price-taking and free entry force P = MC = minimum AC. But real-world market failures — market power, externalities, public goods, immobility — make that outcome unattainable, and neither markets nor governments deliver it perfectly. The practical question is therefore never whether perfect efficiency is achieved (it is not) but which imperfection, market or government, is the less costly.
[/verdict]
`,

"s24a-q3": `
[def]
An **indifference curve** shows all combinations of two goods yielding a consumer equal utility; a **budget line** shows the combinations affordable at given prices and income. A price *rise* pivots the budget line inward. The total effect of the price change (the **price effect**) splits into a **substitution effect** (the good is now relatively dearer, so less is bought — always negative for a price rise) and an **income effect** (real purchasing power has fallen — less is bought if the good is normal, but *more* if it is inferior).
[/def]
## Normal good
[chain]
the price of good X rises → the budget line pivots inward
substitution effect: X is relatively dearer, so the consumer moves along the original indifference curve buying less X (a→b, via a compensated budget line)
income effect: real income has fallen and X is normal, so demand for X falls further (b→c)
both effects reduce quantity demanded → demand falls substantially, tracing a firmly downward-sloping demand curve
[/chain]
[diagram:indifference {"kind":"normal"} Normal good (shown for a price fall; reverse the arrows for a rise): the substitution effect (a→b) and income effect (b→c) reinforce each other]
## Giffen good
[chain]
the price of X rises → the substitution effect still says buy less X
but X is a strongly inferior staple absorbing a large share of a poor consumer's budget
the fall in real income makes the consumer buy MORE X (a positive income effect for a price rise)
the income effect outweighs the substitution effect → quantity demanded RISES as price rises
this produces an upward-sloping demand curve
[/chain]
[diagram:indifference {"kind":"giffen"} Giffen good: the perverse (dominant) income effect outweighs the substitution effect, so a price change moves demand the "wrong" way]
## Assessment of the difference
[eval]
- The two goods differ **only in the direction and size of the income effect** — the substitution effect operates identically (against the good) in both cases; it is the income effect that reverses the outcome for a Giffen good.
- The *extent* of the difference depends on the **share of the budget** spent on the good (a larger share means a larger income effect, making Giffen behaviour possible), the **marginal rate of substitution** (curvature of the indifference curves), and the resulting **price elasticity of demand**.
- **Giffen goods require extreme, rare conditions** — a staple with no close substitutes dominating a poor household's spending. Documented real-world cases are very scarce, so for almost all goods the practical difference is one of *degree* (inferior goods respond less strongly because the negative income effect partly offsets the substitution effect) rather than a reversal of direction.
- The analysis assumes rational, consistent consumers with stable preferences — behavioural factors (habit, advertising) may blur the distinction in reality.
[/eval]
[verdict]
Analytically the contrast is sharp: a price rise reduces demand for the normal good but *increases* it for the Giffen good, because the dominant income effect reverses the response. In practice, however, Giffen goods are a theoretical curiosity — for the overwhelming majority of goods a price rise cuts demand, and the real difference between a normal and an inferior (non-Giffen) good is only the *magnitude* of the response, not its direction. The extent of any difference is ultimately governed by the size of the income effect relative to the substitution effect.
[/verdict]
`,

"s24a-q4": `
[def]
**Economic growth** — an increase in real GDP over time. *Actual* growth uses up existing spare capacity (a movement toward the production possibility frontier); *potential* growth expands the economy's capacity (an outward shift of the PPC / rightward shift of LRAS).
[/def]
## The case for the argument
[chain]
government spending (G) is a component of AD = C + I + G + (X−M)
extra G raises aggregate demand directly
the multiplier amplifies it: the initial spending becomes income, part of which is re-spent, generating further rounds of income
with spare capacity, real output and employment rise — actual growth
[/chain]
[diagram:keynesianCross {"kind":"multiplier"} Higher government spending raises the aggregate expenditure line, increasing equilibrium national income by a multiple of the initial injection]
Moreover, spending directed at infrastructure, education and research raises *potential* growth: better capital and human capital shift LRAS right, delivering growth today and higher capacity tomorrow.
[diagram:ppc {"shift":"out","inside":true} Government spending can both move the economy from inside the PPC toward it (actual growth) and shift the frontier outward (potential growth)]
## Why "spend more, it's good for the country" does not follow automatically
[eval]
- **Capacity constraint.** If the economy is near full employment with little spare capacity, extra spending raises the price level (demand-pull inflation) rather than real output, and sucks in imports — worsening the current account and long-run competitiveness.
- **Composition of spending matters.** Transfers and current consumption raise AD only once; only *investment-type* spending (infrastructure, education, skills, technology) raises potential output. Growth also depends on the availability of complementary factors — capital, a skilled workforce, resources, access to finance and FDI, and the ability to combine them.
- **Financing and crowding out.** A larger deficit may raise interest rates, crowding out private investment; financing by higher taxes reduces C and weakens incentives — so the *net* effect on AD can be much smaller than the gross injection.
- **Government failure.** Projects may be chosen politically rather than on merit, be poorly executed, or arrive with the wrong timing (lags can make stimulus pro-cyclical).
- **Growth is not unconditionally "good".** It may bring rising income inequality, environmental degradation and over-consumption of scarce, finite resources — so more spending is not automatically beneficial for the country's welfare, only for measured GDP.
- **Multiplier size.** A large marginal propensity to withdraw (high saving, tax and import propensities) shrinks the multiplier, limiting the growth gain.
[/eval]
[verdict]
Increased government spending *can* cause economic growth — powerfully so in a recession with spare capacity, and durably when it builds productive capacity. But the argument's "therefore it is sensible to spend more" does not follow automatically: the effect depends on the level of spare capacity, the type of spending, how it is financed, and the risk of government failure — and growth itself is not unambiguously good once inequality and environmental costs are counted. Agree only with heavy qualification: spend more on productive investment when capacity allows, not spend more unconditionally.
[/verdict]
`,

"s24a-q5": `
[def]
The **standard of living** — the overall material and non-material wellbeing of a population: real income and consumption *plus* health, education, working conditions, leisure and the environment. **National income statistics** (GDP, GNI or NNI per capita) are the standard money proxy for the material dimension. High- and low-income countries are distinguished by GNI per capita (the World Bank's income bands).
[/def]
## What national income statistics can do
[chain]
real GNI per capita measures the average command over goods and services
converted at purchasing-power-parity (PPP) exchange rates, it allows comparison of real purchasing power across countries
it correlates strongly with health, education and other welfare outcomes
it is readily available, regularly updated and internationally standardised
[/chain]
## Why low-vs-high income comparison is especially problematic
[eval]
- **Subsistence and informal sectors.** A large share of low-income countries' output — own-grown food, informal work, barter — goes unrecorded, so their measured income is *understated*, exaggerating the apparent gap with rich countries.
- **Data quality.** Statistical capacity is weaker in poorer countries, so their figures carry wide error margins and are revised heavily.
- **Exchange-rate conversion.** Converting at market rates understates poor countries badly, because non-traded services (haircuts, local food) are far cheaper there; PPP conversion corrects for this, but PPP indices are themselves estimates with their own errors.
- **Distribution.** Averages hide inequality — a high mean GNI with extreme concentration can coexist with mass poverty, so two countries with equal GNI per capita can have very different typical living standards.
- **Composition and context.** What the output *is* matters (investment vs consumption vs defence), as do climate (heating/cooling needs), culture, home production and leisure — all of which differ systematically between rich and poor economies.
- **Non-material welfare is excluded entirely** — life expectancy, literacy, political freedom, environmental quality and safety never enter the accounts, yet differ hugely between low- and high-income countries.
[/eval]
## Alternatives and complements
Composite indicators give a fuller comparison: **HDI** (income + health + education), the **MPI** (breadth of deprivation across health, education and living standards), and the **MEW** (GDP adjusted for leisure, home production and environmental damage), alongside specific social indicators (infant mortality, literacy).
[verdict]
National income statistics are a useful *starting point* for comparing living standards — the correlation between real income and welfare is genuine and the data are comparable at PPP. But precisely for low-vs-high income comparison the biases are at their most severe: informal economies, conversion distortions and distributional blindness all understate poor countries or mislead. Real GNI per capita at PPP should therefore be treated as indicative only, and supplemented with composite and non-monetary indicators (HDI, MPI) to reach a reliable comparison. Used alone it can seriously mislead; used alongside broader measures it remains informative.
[/verdict]
`,

"s24b-q1": `
## (a) Internal economies of scale [3]
[def]
**Internal economies of scale** — reductions in a firm's long-run average cost that result from an increase in the firm's *own* scale of output.
[/def]
[app]
From the information: **technical economies** — better electrode design, battery assembly and chemistry allow more efficient use of capital and labour as battery production expands; and/or **purchasing (bulk-buying) economies** — buying raw materials and capital equipment in bulk for large-scale battery production.
[/app]
## (b) Minimum efficient scale and Table 1.1 [3]
[def]
**Minimum efficient scale (MES)** — the lowest level of output at which a firm's long-run average cost reaches its minimum; beyond MES, no further reduction in average cost is available.
[/def]
[app]
For **Technology A**, average cost is still falling at the largest output shown (115 → 105 → 98 → 97 US$/kwh at 0.5m → 10m kwh), so MES has *not* clearly been reached. For **Technology B**, cost is constant at $80 from 4m kwh onward (90 → 80 → 80), so MES *has* been reached at roughly 4m kwh.
[/app]
## (c) Impact on the ICE labour market in southern Germany [6]
[chain]
demand for labour is a derived demand — derived from demand for the product
the switch to EVs collapses demand for internal-combustion-engine (ICE) production
the demand curve for ICE-producing labour shifts left
the equilibrium wage falls and employment falls → structural (occupational) unemployment
these workers are highly specialised and geographically concentrated, so immobility deepens the problem; retraining is needed to redeploy them
[/chain]
[diagram:sd {"dShift":"left","xlab":"Employment of ICE workers","ylab":"Wage rate","dLabel":"D=MRP","sLabel":"S"} A leftward shift in labour demand for ICE workers lowers both the wage and employment]
## (d) Macroeconomic effects for Saudi Arabia and Singapore [8]
**Saudi Arabia** (45% of GNI from oil exports):
[chain]
the global switch to EVs reduces world oil demand
Saudi export revenue falls → (X−M) falls → AD falls
output, incomes and government revenue fall, with multiplier effects
the government may raise G to offset, or OPEC may restrict supply to prop up the oil price, so the net effect on (X−M) is indeterminate
[/chain]
**Singapore** (fuel duty ≈ 17% of the petrol price):
[chain]
falling petrol and diesel sales cut indirect-tax receipts
the budget position worsens unless spending is cut or other taxes (on electricity or income) are raised
the pattern of consumption shifts toward EVs and electricity
[/chain]
[eval]
- **Saudi Arabia's severity depends on diversification** — whether it can develop alternative export and tax bases (tourism, petrochemicals) — and on OPEC's supply strategy; its heavy oil dependence makes the shock large and structural.
- **Singapore's outcome depends on how EV electricity is generated** — if from oil, some demand persists — and on substitute revenue instruments (road pricing, EV taxes); its far more diversified economy makes the shock much smaller than Saudi Arabia's.
- For both, the effect depends on the **time frame**: a gradual transition allows adjustment, whereas a rapid one concentrates the disruption.
[/eval]
[verdict]
Both economies face negative demand and fiscal effects, but the scale differs sharply: Saudi Arabia's dependence on oil for nearly half its GNI makes the switch a major structural threat requiring diversification, whereas Singapore's diversified economy and replaceable tax base mean a more manageable fiscal adjustment.
[/verdict]
`,

"s24b-q2": `
[def]
**Market failure** — the free market fails to allocate resources so as to maximise total social welfare: at the margin MSB ≠ MSC. It can take the form of allocative inefficiency (wrong quantities — from externalities, public goods or market power), productive inefficiency (output not at minimum cost), or information failure.
[/def]
The meaning is best shown with a negative production externality — firms count only private costs, so market output exceeds the social optimum:
[diagram:externality {"type":"negProd"} Negative production externality: MSC > MPC, so the market over-produces at Qm relative to Q*, creating a deadweight welfare loss]
## Policy 1: indirect taxation (for negative externalities)
[chain]
a per-unit tax ≈ the marginal external cost is imposed on producers
the private cost curve (MPC) shifts up toward MSC
price rises and output falls toward the social optimum Q*
the externality is internalised and the welfare loss shrinks — allocative efficiency improves
tax revenue is raised for the government
[/chain]
[diagram:tax {} An indirect tax shifts supply up by the tax per unit, moving output toward the social optimum and sharing the burden between consumers and producers]
## Policy 2: subsidy (for positive externalities / merit goods)
[chain]
where MSB > MPB (a positive externality), the market under-consumes
a subsidy lowers producers' costs / the price consumers pay
supply shifts down/right, price falls and output rises toward the social optimum
[/chain]
[diagram:subsidy {} A subsidy shifts supply down by the subsidy per unit, expanding output of the under-provided good toward the social optimum]
## Evaluation
[eval]
- **Measurement.** The precise value of the marginal external cost or benefit is unknowable, so the tax or subsidy may be set at the wrong size — correcting imperfectly or over-correcting (government failure).
- **Subsidies are costly** — an opportunity cost of public funds requiring a value judgement against alternative uses; they are also politically difficult to withdraw once granted, and may subsidise inefficiency.
- **Price elasticity of demand matters for taxes** — with inelastic demand, a tax raises revenue but changes quantity little, so the correction is weak; effects can also take a long time where production processes or contracts are long.
- **Alternatives** — regulation, tradable permits, direct provision, information/advertising — may suit particular goods better; advertising is costly with uncertain persuasive effect, and direct provision risks state inefficiency.
- **Regressiveness / distribution.** Indirect taxes fall proportionally harder on low-income households.
- Intervention *can* reduce inefficiency, but the **net** effect is not always positive once administrative and distortionary costs are netted off — the case is strongest where the externality is large and reasonably measurable.
[/eval]
[verdict]
Market failure exists in all economies because externalities, public goods, information failures and market power are pervasive. Taxes and subsidies are the natural price-mechanism corrections and can move output toward the social optimum, but their success is a matter of calibration and context: the case for intervention is strongest where the failure is large and measurable, and weakest where information problems make government failure as likely as improvement. Well-designed intervention improves welfare; poorly designed intervention can worsen it.
[/verdict]
`,

"s24b-q3": `
[def]
**Supernormal (excess) profit** — profit above normal profit, where **normal profit** (the minimum return needed to keep the entrepreneur in the industry — the opportunity cost of enterprise) is already included in average cost. A firm therefore *continues to exist* in the long run whenever AR ≥ AC, so supernormal profit is by definition not required for survival.
[/def]
## Perfect competition
[chain]
in the short run, a rise in demand can lift price above AC → supernormal profit
free entry attracts new firms, market supply rises and price falls
in the long run, AR = minimum AC → normal profit only
firms continue to exist indefinitely on normal profit — supernormal profit is transitory and outside any individual firm's control
[/chain]
[diagram:pc {"profit":"super"} Short-run supernormal profit in perfect competition — competed away by entry, so it is transitory]
[diagram:pc {"profit":"normal"} Long-run equilibrium: the firm survives earning only normal profit, at P = MC = minimum AC]
Even in the short run, a competitive firm continues to produce while making a *loss* provided AR ≥ AVC (the shutdown rule), which further confirms that supernormal profit is not necessary for continued existence.
## Monopoly
[chain]
barriers to entry block the competitive erosion of profit
a profit-maximising monopolist (MC = MR) can earn persistent long-run supernormal profit
but persistence is an *ability*, not a *necessity* — a monopolist earning only normal profit (AR tangent to AC) also continues to exist
[/chain]
[diagram:monopoly {"profit":true} A monopoly can sustain supernormal profit in the long run behind entry barriers — but it does not need it to survive]
## Evaluation
[eval]
- **Supernormal profit has functions beyond survival.** It funds **dynamic efficiency** — R&D, investment in better techniques and products — so it may be *necessary for long-run competitiveness and growth*, even though not for existence. This is the strongest sense in which the statement contains truth.
- **Monopolists may deliberately forgo supernormal profit** — pursuing sales-revenue maximisation, using limit pricing to deter entry, or being subject to price regulation — and still survive.
- **Natural monopoly / high fixed costs.** Where costs fall over the whole market, a firm may not earn supernormal profit at all yet remain the sole viable producer.
- **In perfect competition the *prospect* of short-run supernormal profit** is what drives entry and exit — it is essential to the market mechanism as a signal, not to any single firm's existence.
- The true long-run survival condition in *both* structures is normal profit (AR ≥ AC); firms making sustained losses exit.
[/eval]
[verdict]
Supernormal profit is never *necessary* for the continued existence of firms in either perfect competition or monopoly — normal profit suffices, and that is exactly what perfect competition delivers in the long run. It is better understood as a transitory signal in perfect competition and a sustainable option (and innovation fund) in monopoly. The one defensible qualification is that supernormal profit may be necessary not for *survival* but for *dynamic efficiency* — the investment that keeps firms competitive over time.
[/verdict]
`,

"s24b-q4": `
[def]
The 2022 inflation was **cost-push / imported**: pandemic and war disrupted supply, shifting aggregate supply left. The policy mix described is internally contradictory — a **fiscal expansion** (tax cuts) alongside a **monetary contraction** (higher interest rates).
[/def]
[diagram:adas {"model":"keynesian","shift":"as-left"} The underlying problem: a leftward shift of AS raises the price level while lowering real output — supply-side inflation]
## The tax cuts
[chain]
lower taxes raise households' disposable income and firms' retained profits
consumption and investment rise → AD shifts right
because supply is constrained, the extra demand feeds mainly into higher prices, not output
inflation *worsens* — so the fiscal arm pulls against the objective of controlling inflation
[/chain]
(A partial defence: cuts to *indirect* taxes lower costs and prices directly, shifting AS right, and corporate-tax cuts could eventually expand supply — but cuts to *income* tax are straightforward demand stimulus.)
## The higher interest rates
[chain]
borrowing becomes dearer and saving more rewarding
credit-financed consumption and investment fall
the exchange rate appreciates → import prices fall, directly attacking the imported component of the inflation
AD growth slows and inflationary pressure eases
[/chain]
## Evaluation
[eval]
- **The two policies work against each other.** The net effect on AD — and hence on inflation — depends on their relative magnitudes, which the government cannot know precisely (it knows neither multiplier exactly), so the outcome is uncertain and could even be net expansionary.
- **Both act on demand, but the cause is supply.** Even the coherent (monetary) arm reduces inflation only by creating slack — a high output/unemployment cost per point of disinflation — and cannot restore the lost supply of goods.
- **Time lags.** Interest-rate effects take 12–24 months, so they may arrive after the supply shock has passed, destabilising rather than stabilising the economy.
- **Expectations and credibility.** Sending contradictory signals (stimulating with one hand, tightening with the other) undermines the central bank's credibility, making inflation expectations — and hence wage claims — harder to anchor.
- **Side-effects of higher rates.** Mortgage and debt-service costs rise (so measured inflation may briefly *rise*), long-run investment is depressed, and the appreciation harms exporters.
- **The coherent alternative** would have been monetary restraint plus supply-side repair, with fiscal policy at most neutral rather than expansionary.
[/eval]
[verdict]
The mix is poorly designed for controlling this largely cost-push inflation: monetary tightening pulls in the right direction but at real cost, while the tax cuts push inflation *up*. Unless the tax cuts were narrowly targeted at production costs (indirect taxes), the government's ability to control inflation is weak — the two policies partly cancel out, both operate on demand when the problem is on the supply side, and the contradictory stance damages the expectations that matter most.
[/verdict]
`,

"s24b-q5": `
[def]
**Globalisation** — the growth of worldwide economic links: flows of goods, services, capital and people, with production processes subdivided across countries (phones, cars, garments). A **low-income country** — one with GNI per capita below the World Bank threshold. **Standard of living** — material wellbeing (real GNI per head and what it buys) plus non-material wellbeing (health, education, working conditions, environment).
[/def]
## Positive impacts
[chain]
FDI, aid and commercial finance fund resource extraction and manufacturing
this injection into the circular flow raises incomes, with a multiplier effect
employment is created, typically at wages above local alternatives
export revenues fund imports of capital goods and essentials
technology and skills transfer raise productivity
potential growth follows — the PPC shifts outward — and a wider tax base funds health and education
[/chain]
[diagram:ppc {"shift":"out"} Investment and technology transfer raise a low-income country's productive capacity — potential growth]
## Negative impacts
[eval]
- **Destruction of indigenous industry.** Large-scale foreign production can undercut and wipe out local firms; the resulting job losses may exceed the jobs created.
- **Local monopoly power.** An MNC may become a dominant local supplier, exploiting consumers through higher prices and lower output.
- **Transfer pricing.** Profits are shifted to low-tax havens, gutting the tax base that should fund education and health, so GNI gains less than GDP.
- **Low-skilled jobs and expatriate management.** The jobs created may be low-skilled and insecure, with senior roles filled by expatriates, limiting human-capital gains.
- **Resource exploitation and externalities.** Extraction can ignore local customs and cause environmental damage (pollution, displacement of communities); "dirty" industries may be exported to lax jurisdictions.
- **Vulnerability and debt.** Exposure to volatile global capital and commodity prices, and reluctance of private creditors to grant debt relief in crises (e.g. Sri Lanka).
- **Uneven distribution.** GNI can rise while most households' living standards stagnate.
[/eval]
[verdict]
Globalisation offers a low-income country the fastest available route to higher living standards — capital, technology and market access it cannot generate internally — and the record of East Asia and of manufacturing-led development shows the potential. But the outcome is *conditional, not automatic*: it depends on the type of activity (manufacturing with local linkages versus enclave extraction), the state's bargaining power and ability to tax, and policies that spread the gains and protect the environment. The likely impact on the standard of living is positive on average, but with serious distributional, environmental and dependency caveats that can, in poorly governed cases, leave a country little better off.
[/verdict]
`

});
