/* Notes: 9.1 – 9.4 */
window.NOTES = window.NOTES || [];
const N9 = [

{ id: "9.1.1", title: "The multiplier process", tags: ["multiplier", "mpc", "mps", "mpm", "mrt", "national income determination"], body: `
[def]
The **multiplier (k)** — the ratio of the final change in national income to the initial change in injections: ΔY = k × ΔJ.
[/def]
[chain]
injection (e.g. investment) increases incomes
part of the extra income is spent on domestic goods and services
that spending becomes income for others
the process continues, smaller each round
effect depends on the marginal propensity to consume domestic output
total rise in Y is a multiple of the initial injection
[/chain]
Formulae:
- Closed economy, no government: **k = 1/(1−mpc) = 1/mps**
- With government and trade (open economy): **k = 1/(mps + mrt + mpm)** = 1 ÷ marginal propensity to withdraw
Propensities (average = share of total income; marginal = share of *extra* income):
| Measure | Average | Marginal |
| consume | apc = C/Y | mpc = ΔC/ΔY |
| save | aps = S/Y | mps = ΔS/ΔY |
| import | apm = M/Y | mpm = ΔM/ΔY |
| tax | art = T/Y | mrt = ΔT/ΔY |
Calculation: mps 0.1, mrt 0.2, mpm 0.2 → k = 1/0.5 = 2; a $10bn rise in investment raises equilibrium Y by $20bn.
[diagram:keynesianCross {"kind":"multiplier"} Income–expenditure diagram: a rise in AE raises equilibrium income by a multiple]
National income is in equilibrium where AD (planned expenditure) = output/income, or equivalently where planned injections = planned withdrawals.
` },

{ id: "9.1.2", title: "Components of Aggregate Demand and their determinants", tags: ["aggregate demand", "consumption function", "savings function", "accelerator", "investment", "net exports"], body: `
**AD = C + I + G + (X − M)**
## Consumption function
[def]
C = a + bY: **autonomous consumption (a)** — spending independent of income (survival needs, funded by borrowing/saving); **induced consumption (bY)** — spending that rises with income, b = mpc.
[/def]
Determinants: income (dominant), wealth, interest rates, credit availability, expectations, income distribution.
## Savings function
S = −a + (1−b)Y — the mirror of consumption: autonomous dissaving at zero income, induced saving as income rises. Determinants: income, interest rates, confidence, saving habits/institutions.
## Investment
- **Autonomous investment** — independent of income changes (replacement, innovation-driven).
- **Induced investment** — responds to *changes* in income/output.
[def]
The **accelerator** — investment depends on the *rate of change* of income: rising output requires new capacity, so I = v × ΔY. Small changes in growth cause large swings in investment.
[/def]
Other determinants: interest rates (cost of borrowing), business confidence ("animal spirits"), corporate taxes, technology.
## Government spending
Set by policy: public services, infrastructure, transfers (transfers are not in G directly but affect C). Driven by political priorities and the fiscal stance, not income mechanically.
## Net exports (X − M)
X depends on world income, competitiveness, exchange rate; M rises with domestic income (mpm) and falls with competitiveness of home output.
` },

{ id: "9.1.3", title: "Full employment and equilibrium income: inflationary and deflationary gaps", tags: ["inflationary gap", "deflationary gap", "full employment income"], body: `
[def]
**Equilibrium national income (Ye)** — where planned expenditure equals output (or injections = withdrawals). **Full employment income (Yf)** — the output when all willing resources are employed. Nothing guarantees Ye = Yf.
[/def]
[chain]
**deflationary gap**: Ye < Yf
planned spending too low to buy full-employment output
demand-deficient unemployment
gap = the shortfall of AE at Yf
[/chain]
[chain]
**inflationary gap**: Ye > Yf
planned spending exceeds what full employment can produce
excess demand cannot be met by real output
prices rise — demand-pull inflation
[/chain]
[diagram:keynesianCross {"kind":"deflationary"} Deflationary gap: equilibrium income below full employment]
[diagram:injWith {"shift":"up"} Injections–withdrawals view: J = W determines Ye; shifts in J move equilibrium income]
Policy implication: fiscal/monetary stimulus to close a deflationary gap; restraint to close an inflationary gap — scaled by the multiplier.
` },

{ id: "9.2.1", title: "Actual growth versus potential growth", tags: ["actual growth", "potential growth", "economic growth"], body: `
[def]
**Economic growth** — an increase in the total output of goods and services produced in an economy over time, typically measured by real GDP.
[/def]
[chain]
**actual growth**: increase in real GDP
caused by increase in AD (= C+I+G+(X−M)) using existing spare capacity
represented by a shift of AD, or a move from inside the PPC toward it
[/chain]
[chain]
**potential growth**: increase in the economy's productive capacity
the maximum output at full employment rises
caused by an increase in the quantity or quality of factors of production, or advances in technology
represented by an outward shift of the PPC or a rightward shift of LRAS
[/chain]
[diagram:ppc {"shift":"out","inside":true} Actual growth: A→B toward the frontier; potential growth: the frontier itself shifts out]
[diagram:adasGrowth {} Potential growth as a rightward LRAS shift]
Actual growth without potential growth hits the capacity ceiling (inflation); potential growth without actual growth leaves capacity idle (a widening negative output gap).
` },

{ id: "9.2.2", title: "Positive and negative output gaps", tags: ["output gap"], body: `
[def]
**Output gap** — the difference between actual output and potential output. **Negative gap**: actual < potential — spare capacity, demand-deficient unemployment, downward pressure on inflation. **Positive gap**: actual > potential (temporarily, via overtime/intensive factor use) — overheating, accelerating inflation.
[/def]
[chain]
AD falls in a recession
actual GDP drops below trend/potential
negative output gap opens
unemployment rises, inflation eases
recovery closes the gap; beyond potential a positive gap ignites demand-pull inflation
[/chain]
[diagram:adas {"model":"keynesian"} Equilibrium below Yf: a negative output gap with spare capacity]
Measurement is imprecise — potential output is unobservable and estimated from trends, so gaps are revised heavily; a caution for policy fine-tuning.
` },

{ id: "9.2.3", title: "The business (trade) cycle", tags: ["business cycle", "trade cycle", "automatic stabilisers"], body: `
[def]
The **business cycle** — recurring fluctuations of real GDP around its trend: **boom/peak → recession/downturn → trough/slump → recovery/expansion**.
[/def]
[diagram:businessCycle {} Phases of the cycle around trend growth]
Causes:
- **Demand shocks** — swings in confidence and investment (animal spirits), policy changes, external/trade shocks.
- **Multiplier–accelerator interaction** — rising income → induced investment → more income; the process overshoots and reverses.
- **Supply shocks** — oil prices, pandemics, harvests.
- Stock (inventory) cycles and credit cycles.
[def]
**Automatic stabilisers** — features of the tax-benefit system that dampen the cycle *without* any policy decision: in booms, tax receipts rise and benefit spending falls (restraining AD); in recessions the reverse cushions the fall.
[/def]
They reduce the multiplier's size, moderating both directions of the cycle — but only dampen, never eliminate, fluctuations.
` },

{ id: "9.2.4", title: "Policies to promote economic growth and their effectiveness", tags: ["growth policies"], body: `
Match the policy to the type of growth sought:
**Actual growth (close a negative output gap)** — expansionary demand-side policy:
- fiscal: cut taxes/raise G → AD rises (multiplied)
- monetary: cut interest rates / QE → C and I rise
**Potential growth (shift LRAS/PPC)** — supply-side policy:
- education/training and health (labour quality)
- infrastructure and incentives for investment and R&D (capital, technology)
- labour-market and product-market reform, competition, deregulation
- encouraging participation, immigration of skilled labour, FDI
[eval]
- Demand policies only work with spare capacity — at full employment they cause inflation; effect sizes depend on the multiplier, confidence and crowding out.
- Supply-side policies are slow (a decade for education), costly, and uncertain; market-based reforms can raise inequality.
- **Level of spare capacity** determines the right mix; sustainable and inclusive growth (9.2.5–9.2.6) may constrain the choice — growth of *what* and *for whom* matters, not just the rate.
- Availability of factors of production, access to finance, and available FDI and technology condition what is achievable.
[/eval]
` },

{ id: "9.2.5", title: "Inclusive economic growth", tags: ["inclusive growth", "equity", "equality"], body: `
[def]
**Inclusive economic growth** — growth whose benefits are widely shared across society, raising living standards across income groups and expanding opportunity, not just average GDP.
[/def]
[chain]
growth concentrated in one sector/region/group
inequality widens even as GDP rises
relative poverty and social tension increase
growth is not inclusive
[/chain]
Impact of growth on equity/equality is ambiguous: growth can pull workers into better jobs and fund redistribution — or reward capital owners and skilled workers disproportionately (skill-biased technical change).
Policies to promote inclusiveness:
- investment in education, health and skills accessible to all
- progressive taxation funding transfers and public services
- regional development, infrastructure connecting poor areas
- labour-market inclusion: minimum wages, anti-discrimination, support for female participation
- access to finance for small firms
` },

{ id: "9.2.6", title: "Sustainable economic growth", tags: ["sustainable growth", "environment", "climate change"], body: `
[def]
**Sustainable economic growth** — growth that meets the needs of the present without compromising the ability of future generations to meet their own needs — growth that doesn't threaten future generations' ability to experience growth.
[/def]
[chain]
growth uses resources and generates emissions
non-renewables depleted; renewables over-harvested
pollution and CO₂ accumulate → climate change
future productive capacity and welfare threatened
growth today can undermine growth tomorrow
[/chain]
**Using vs conserving resources**: current output leans on natural capital; sustainability requires substituting renewable inputs, recycling, and efficiency gains so the resource base survives.
Mitigation policies:
- carbon taxes / emissions trading (price the externality)
- regulation and bans (emission standards, phase-outs of coal)
- subsidies for renewables, clean tech R&D, public transport
- international agreements (climate summits) to prevent free-riding
[eval]
- Trade-off with growth is real in the short run (costs of transition, stranded assets) but green investment itself creates output and jobs.
- Global externality → any one country's action is diluted; enforcement of agreements is weak.
- GDP mismeasures sustainability — it counts resource depletion as income (see MEW, 11.3.3).
[/eval]
` },

{ id: "9.3.1", title: "Full employment", tags: ["full employment"], body: `
[def]
**Full employment** — the level of employment where everyone willing and able to work at going wage rates can find a job; unemployment is at its natural/equilibrium rate, consisting only of frictional and structural elements.
[/def]
Full employment does **not** mean zero unemployment:
[chain]
people always move between jobs (frictional)
industries always rise and decline (structural)
so some positive unemployment persists at "full" employment
demand-deficient (cyclical) unemployment is zero at full employment
[/chain]
Corresponds to output at Yf/potential GDP; pushing unemployment below this accelerates inflation (10.2.5).
` },

{ id: "9.3.2", title: "Equilibrium and disequilibrium unemployment; hysteresis", tags: ["equilibrium unemployment", "disequilibrium unemployment", "hysteresis"], body: `
[def]
**Equilibrium unemployment** — unemployment existing when the labour market clears (aggregate demand for labour = aggregate supply at the going wage): frictional + structural = the natural rate.
**Disequilibrium unemployment** — the wage is held above the market-clearing level so labour supply exceeds demand: demand-deficient (cyclical) unemployment when AD falls and wages are sticky downward, or real-wage (classical) unemployment from wages pushed above equilibrium.
[/def]
[def]
**Hysteresis** — prolonged unemployment raises the equilibrium rate itself: the long-term unemployed lose skills, motivation and attachment to the labour force, so cyclical unemployment leaves a permanent structural scar.
[/def]
[chain]
recession creates cyclical unemployment
long spells erode human capital
the unemployed become less employable even when demand recovers
natural rate ratchets up
demand recovery alone no longer restores the old employment level
[/chain]
Hysteresis is the strongest argument for acting quickly against recessions.
` },

{ id: "9.3.3", title: "Voluntary and involuntary unemployment", tags: ["voluntary unemployment", "involuntary unemployment"], body: `
[def]
**Voluntary unemployment** — workers choose not to accept jobs at the going wage (searching for better matches, or benefits make work unattractive).
**Involuntary unemployment** — workers willing to work at the going wage cannot find jobs — no vacancies exist for them.
[/def]
[chain]
equilibrium unemployment is largely voluntary in nature (search, mismatch)
disequilibrium/demand-deficient unemployment is involuntary
the distinction determines the remedy
voluntary → incentives, information, benefit reform
involuntary → raise aggregate demand
[/chain]
The line blurs in practice: refusing a job far below one's skills is "voluntary" only formally — judgements about benefit generosity and acceptable work are normative.
` },

{ id: "9.3.4", title: "Natural rate of unemployment", tags: ["natural rate of unemployment", "NAIRU"], body: `
[def]
The **natural rate of unemployment** — the rate when the labour market is in equilibrium (only frictional + structural unemployment); the rate consistent with stable inflation, toward which the economy gravitates in the long run (the vertical LRPC sits at it — 10.2.5).
[/def]
Determinants:
- efficiency of job matching (information, job centres)
- generosity/duration of unemployment benefits (search time)
- skills mismatch and pace of structural change
- labour mobility (geographical/occupational, 9.3.6)
- union power, minimum wages, employment protection
- taxes on employment (the wedge)
Policy implications:
[chain]
demand-side policy cannot cut unemployment below the natural rate — only inflation results
lowering unemployment durably requires lowering the natural rate itself
supply-side tools: training, mobility support, benefit and matching reform
[/chain]
` },

{ id: "9.3.5", title: "Patterns and trends in (un)employment", tags: ["unemployment patterns", "employment trends"], body: `
Recurring patterns across economies:
- **By age** — youth unemployment typically 2–3× the adult rate (no experience, last-in-first-out).
- **By skill/education** — unemployment falls sharply with qualifications; unskilled workers bear structural change.
- **By region** — declining industrial regions vs booming service hubs; house prices impede movement.
- **By gender** — participation gaps; female employment concentrated in some sectors, part-time work.
- **Duration** — long-term unemployment concentrated among the low-skilled and older workers (hysteresis risk).
Trends: deindustrialisation shifts employment from manufacturing to services; casualisation/gig work and part-time growth; rising participation of women; ageing workforces; technology destroying routine jobs while creating skilled ones.
Interpreting data: unemployment rate hides discouraged workers and under-employment; employment/participation rates complete the picture.
` },

{ id: "9.3.6", title: "Mobility of labour", tags: ["labour mobility", "geographical mobility", "occupational mobility"], body: `
[def]
**Geographical mobility** — ability of workers to move between places for work. **Occupational mobility** — ability to move between types of job/occupation.
[/def]
Factors limiting geographical mobility:
- housing costs and availability; transaction costs of moving
- family and social ties, children's schooling
- regional information gaps; national borders (visas, language)
Factors limiting occupational mobility:
- skills and qualifications needed for the new occupation
- cost and time of retraining; age
- experience requirements, professional licensing, union entry rules
[chain]
immobile labour cannot follow demand
vacancies coexist with unemployment (mismatch)
structural unemployment persists; wage differentials widen
supply-side policies (training, relocation help, housing) raise mobility
[/chain]
` },

{ id: "9.3.7", title: "Policies to reduce unemployment and their effectiveness", tags: ["unemployment policies"], body: `
Match the tool to the type:
| Type of unemployment | Policy |
| Demand-deficient (cyclical) | expansionary fiscal/monetary policy to raise AD |
| Frictional | job information/matching services, moderate benefit reform |
| Structural | retraining, education, regional policy, mobility support |
| Real-wage | labour-market flexibility (with equity costs) |
[chain]
expansionary policy raises AD
output rises; labour is derived demand
employment rises — but only while spare capacity exists
at the natural rate, further stimulus → inflation, not jobs
[/chain]
[eval]
- Diagnosis matters most: demand-side cures fail against structural causes, and vice versa.
- Supply-side measures work slowly and cost heavily; training quality varies (government failure risk).
- Hysteresis argues for early, aggressive demand support in recessions.
- Trade-offs: with inflation (Phillips curve), budget deficits, and possibly the current account as imports rise.
[/eval]
` },

{ id: "9.4.1", title: "Money: definition, functions, characteristics", tags: ["money", "functions of money"], body: `
[def]
**Money** — anything generally accepted as a means of payment.
[/def]
Functions:
- **Medium of exchange** — eliminates the double coincidence of wants that barter requires.
- **Store of value** — holds purchasing power over time (inflation erodes this).
- **Unit of account** — common measure for pricing and comparing value.
- **Standard of deferred payment** — allows contracts and credit fixed in money terms.
Characteristics of good money: general acceptability, durability, portability, divisibility, scarcity/limited supply, uniformity, stability of value.
[chain]
high inflation destroys the store-of-value function
then the deferred-payment and unit-of-account functions
finally people abandon it as a medium of exchange (dollarisation, barter)
stable value underpins all four functions
[/chain]
` },

{ id: "9.4.2", title: "Money supply", tags: ["money supply", "narrow money", "broad money"], body: `
[def]
The **money supply** — the total stock of money in the economy at a point in time.
[/def]
Measures form a spectrum by liquidity:
- **Narrow money (M0/M1)** — cash in circulation plus sight (demand) deposits — immediately spendable.
- **Broad money (M2/M3/M4)** — narrow money plus savings/time deposits and other near-money assets.
Most money is **bank deposits**, not cash — created by commercial bank lending (9.4.5). The chosen measure matters for policy: the quantity theory (9.4.3) links whichever "M" is used to nominal spending, but the measures can move differently.
` },

{ id: "9.4.3", title: "Quantity theory of money (MV = PT)", tags: ["quantity theory", "fisher equation", "MV=PT"], body: `
[def]
The **Fisher identity**: **MV = PT** — money supply × velocity of circulation = price level × volume of transactions (or output, in the MV = PY form).
[/def]
As an identity it is always true; it becomes the **quantity theory** with two assumptions:
[chain]
V stable (payment habits change slowly)
T/Y fixed at full employment in the long run
then ΔM feeds directly into ΔP
inflation is proportional to monetary growth — "inflation is always and everywhere a monetary phenomenon"
[/chain]
[eval]
- V is **not** always stable — it shifts with financial innovation and crises (QE raised M sharply with little inflation while V collapsed).
- With spare capacity, extra M can raise T (output) instead of P.
- Causation can run backwards: prices rising for cost reasons may induce accommodating money growth.
[/eval]
` },

{ id: "9.4.4", title: "Functions of commercial banks", tags: ["commercial banks", "liquidity", "profitability", "reserve ratio", "capital ratio"], body: `
Functions:
- **Accepting deposits** — demand (sight/current) accounts for payments; savings/time accounts paying interest.
- **Lending** — overdrafts (flexible, expensive) and loans (fixed term); the core profit source.
- **Holding/providing assets** — cash, securities, loans on the asset side; deposits and equity on the liability side.
- Payment services, foreign exchange, financial advice.
[def]
**Reserve ratio** — cash/liquid reserves as a fraction of deposits (ability to meet withdrawals). **Capital ratio** — shareholders' capital relative to (risk-weighted) assets (ability to absorb losses).
[/def]
Objectives — the banker's trilemma:
[chain]
**liquidity**: meet withdrawals on demand → hold cash/short assets, which earn little
**profitability**: earn returns → lend long and risky, which is illiquid
**security**: avoid losses → lend safe, which pays less
each objective conflicts with the others — banks hold a portfolio balancing all three
[/chain]
` },

{ id: "9.4.5", title: "Causes of changes in the money supply in an open economy", tags: ["credit creation", "bank credit multiplier", "central bank", "quantitative easing", "deficit financing"], body: `
## Credit creation and the bank credit multiplier
[chain]
bank receives a new deposit
keeps a fraction (reserve ratio r) as reserves
lends the rest — the loan is spent and redeposited
the next bank repeats
total deposits created = initial deposit × **1/r** (the credit multiplier)
[/chain]
Example: r = 10% → $100 of new reserves supports up to $1000 of deposits. Leakages (cash held by public, banks holding excess reserves, weak loan demand) shrink the multiplier in practice.
## Role of the central bank
Issues currency, sets the policy interest rate, acts as lender of last resort, manages reserves, conducts open-market operations (buying securities injects reserves → expands credit; selling contracts it), sets reserve/capital requirements.
## Government deficit financing
A deficit financed by borrowing *from the banking system* (or directly from the central bank — monetisation) creates new money; financing by selling bonds to the non-bank public largely does not.
## Quantitative easing
[def]
**QE** — the central bank creates new money electronically to buy financial assets (mainly government bonds) from the market, raising asset prices, lowering long-term yields, and injecting reserves into banks to encourage lending.
[/def]
## Balance of payments changes
Under fixed/managed exchange rates, a BoP surplus obliges the central bank to buy foreign currency with newly created domestic money → M rises; a deficit contracts it (unless sterilised).
` },

{ id: "9.4.6", title: "Policies to reduce inflation and their effectiveness", tags: ["anti-inflation policy", "inflation control"], body: `
Match the cure to the cause:
## Demand-pull inflation
- **Monetary policy** — raise interest rates: borrowing costlier, saving more attractive, C and I fall; exchange rate appreciates cutting import prices. The standard first-line tool (independent central banks, inflation targets anchor expectations).
- **Contractionary fiscal policy** — raise taxes / cut G to reduce AD directly.
## Cost-push inflation
- Demand restraint works only by creating slack (recession) — costly.
- Supply-side measures: raise productivity, competition policy, cut indirect taxes/tariffs on inputs, currency appreciation to cheapen imports; (historically) incomes policies restraining wages.
[chain]
credibility matters: if workers/firms *expect* low inflation
wage claims and price setting moderate
inflation falls at lower output cost
hence central bank independence and targets
[/chain]
[eval]
- Interest rates act with long lags (12–24 months) and hit borrowers, investment and the exchange rate unevenly.
- Fiscal tightening is politically hard; both demand tools trade off unemployment in the short run (Phillips curve, 10.2.5).
- Wrong diagnosis is costly: squeezing demand against a supply shock deepens the downturn (stagflation dilemma).
[/eval]
` },

{ id: "9.4.7", title: "Demand for money: liquidity preference theory", tags: ["liquidity preference", "demand for money", "keynes"], body: `
[def]
**Liquidity preference** (Keynes) — the demand to hold wealth as money rather than interest-bearing assets, for three motives.
[/def]
- **Transactions motive** — money to finance everyday purchases; rises with income.
- **Precautionary motive** — money held for unforeseen needs; rises with income and uncertainty.
- **Speculative motive** — money held to avoid capital losses on bonds: when interest rates are low (bond prices high), holding money avoids the expected fall in bond prices — so speculative demand is **inversely related to the interest rate**.
[chain]
sum the three motives
total money demand (L) slopes downward against the interest rate
at very low rates, demand may become perfectly elastic — the liquidity trap
[/chain]
[diagram:moneyMarket {} Liquidity preference curve and a fixed money supply determine the rate of interest]
` },

{ id: "9.4.8", title: "Interest rate determination: loanable funds vs Keynesian theory", tags: ["interest rate determination", "loanable funds", "keynesian theory"], body: `
## Loanable funds (classical) theory
[chain]
saving supplies loanable funds (upward-sloping in r)
investment demands them (downward-sloping in r)
the **real** interest rate adjusts to equate S and I
a rise in thrift or fall in investment demand moves r
interest is the reward for waiting/abstinence
[/chain]
[diagram:loanableFunds {} Loanable funds: r* equates planned saving and investment]
## Keynesian (liquidity preference) theory
[chain]
interest is the reward for parting with **liquidity**, not for saving
money supply fixed by the central bank (vertical MS)
money demand = liquidity preference (9.4.7)
r set where MS = L
more money → lower r; stronger liquidity preference → higher r
[/chain]
[diagram:moneyMarket {"shift":true} Keynesian view: an increase in the money supply lowers the equilibrium interest rate]
Contrast: loanable funds is a *real*, flow theory (saving/investment) suited to the long run; Keynes's is a *monetary*, stock theory where saving affects income rather than directly setting r. Modern practice: central banks set the short rate; market forces of saving/investment shape long real rates.
` }

];
N9.forEach(n => NOTES.push(n));
