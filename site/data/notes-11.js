/* Notes: 11.1 – 11.6 */
window.NOTES = window.NOTES || [];
const N11 = [

{ id: "11.1.1", title: "Components of the balance of payments accounts", tags: ["balance of payments", "current account", "financial account", "capital account"], body: `
[def]
The **balance of payments** — a record of all economic transactions between residents of a country and the rest of the world over a period. It always balances overall; "deficit/surplus" refers to individual accounts.
[/def]
- **Current account** — trade in goods (visible balance), trade in services, primary income (investment income, compensation of employees), secondary income (current transfers, e.g. remittances, aid).
- **Capital account** — capital transfers (debt forgiveness, migrants' assets) and non-produced/non-financial assets; usually small.
- **Financial account** — transactions in assets/liabilities: foreign direct investment (FDI), portfolio investment, other investment (bank flows), and reserve assets.
[chain]
current account deficit
must be financed by net inflows on the financial account (asset sales / borrowing) or reserve drawdown
so a persistent deficit builds foreign liabilities
sustainability depends on what the inflows fund — investment vs consumption
[/chain]
` },

{ id: "11.1.2", title: "Effect of policies on the balance of payments", tags: ["balance of payments policies", "fiscal", "monetary", "supply-side", "protectionist", "exchange rate"], body: `
For a current account **deficit**:
- **Contractionary fiscal policy** — lower AD → incomes fall → imports fall (expenditure reducing). Cost: growth and jobs.
- **Monetary policy** — higher rates cut AD and imports (reducing), but also attract capital inflows that *appreciate* the currency, harming competitiveness — the two channels conflict.
- **Supply-side policy** — raise productivity/quality → exports more competitive: the only approach that improves the external position *and* growth together, but slow.
- **Protectionist policy** — tariffs/quotas switch spending to domestic goods (expenditure switching). Risks: retaliation, higher input costs, WTO limits, no cure for underlying uncompetitiveness.
- **Exchange rate policy** — depreciation/devaluation switches expenditure toward domestic output; effectiveness depends on Marshall–Lerner and the J-curve (11.2.5) and risks imported inflation.
[diagram:exchangeRate {"sShift":"right"} Depreciation shown in the market for the currency]
[eval]
- Match the tool to the cause: a deficit from overheating demand → expenditure reduction; from uncompetitiveness → switching + supply-side.
- Mixes are typical: switching without reducing risks inflation at full employment; reducing without switching wastes output.
[/eval]
` },

{ id: "11.1.3", title: "Expenditure-switching vs expenditure-reducing policies", tags: ["expenditure switching", "expenditure reducing"], body: `
[def]
**Expenditure-switching policies** — redirect spending (home and foreign) from foreign to domestic goods: devaluation/depreciation, tariffs, quotas, export subsidies.
**Expenditure-reducing policies** — cut the overall level of domestic spending so imports fall with it: contractionary fiscal and monetary policy.
[/def]
[chain]
switching changes *relative prices* — the composition of spending
reducing changes the *level* of spending
switching preserves output but risks inflation and retaliation
reducing works reliably but costs growth and jobs
a deficit at full employment needs **both**: reduce to make room, switch to fill it with net exports
[/chain]
` },

{ id: "11.2.1", title: "Measuring exchange rates: nominal, real, trade-weighted", tags: ["nominal exchange rate", "real exchange rate", "trade-weighted"], body: `
[def]
**Nominal exchange rate** — the price of one currency in terms of another (e.g. $1.25/£).
**Real exchange rate** — the nominal rate adjusted for relative price levels: RER = nominal × (domestic price level ÷ foreign price level); measures *competitiveness*.
**Trade-weighted (effective) exchange rate** — an index of the currency's value against a basket of partners' currencies, weighted by trade shares.
[/def]
[chain]
nominal rate constant + domestic inflation above partners'
real rate rises
home goods dearer in common-currency terms
competitiveness lost even with "no change" in the visible rate
[/chain]
The trade-weighted index answers "what happened to the currency overall?" when it rises against some currencies and falls against others.
` },

{ id: "11.2.2", title: "Exchange rate determination under fixed and managed systems", tags: ["fixed exchange rate", "managed float", "intervention"], body: `
[def]
**Fixed system** — the government/central bank commits to a par value and maintains it. **Managed float** — the rate floats but the authorities intervene to smooth or steer it within informal bounds.
[/def]
[chain]
market pressure pushes the rate off the peg
central bank intervenes: buys its own currency with reserves (to defend against depreciation) or sells it (against appreciation)
interest rates raised/lowered to attract/repel capital flows
if pressure persists, reserves run out → devalue or abandon the peg
[/chain]
Requirements for a fixed rate: adequate reserves, monetary policy subordinated to the peg, credibility. Managed floats economise on reserves but create uncertainty about the authorities' target.
Under a **free float**, demand (exports, capital inflows) and supply (imports, outflows) of the currency set the rate with no intervention.
` },

{ id: "11.2.3", title: "Revaluation and devaluation", tags: ["revaluation", "devaluation"], body: `
[def]
**Devaluation** — an official *decision* to lower the par value of a currency in a fixed/pegged system. **Revaluation** — an official decision to raise it. (Under floating systems the market-driven equivalents are **depreciation** and **appreciation**.)
[/def]
[chain]
persistent current account deficit + dwindling reserves under a peg
defending the rate requires deflation or high interest rates
government instead devalues
exports cheaper abroad, imports dearer at home
external adjustment without the full domestic squeeze
[/chain]
Devaluation is a policy *choice* with announcement effects (credibility loss, speculation about repeats); depreciation is a continuous market outcome.
` },

{ id: "11.2.4", title: "Exchange rate changes under different systems", tags: ["floating", "fixed", "managed", "appreciation", "depreciation"], body: `
| System | How the rate changes | Term |
| Free float | market demand/supply only | appreciation / depreciation |
| Managed float | market + official intervention | appreciation / depreciation (steered) |
| Fixed/pegged | official decision only | revaluation / devaluation |
[chain]
shift in currency demand (exports, FDI inflows, speculation, interest differentials)
or currency supply (imports, outflows)
float: price adjusts instantly
fixed: quantity pressure absorbed by reserves; rate unchanged until repegged
managed: some of each
[/chain]
[diagram:exchangeRate {"dShift":"right"} A rise in demand for the currency: appreciation under floating; reserve accumulation under a fixed rate]
Trade-offs: floating gives monetary independence and automatic adjustment but volatility; fixed gives certainty and an inflation anchor but sacrifices monetary policy and invites speculative attack.
` },

{ id: "11.2.5", title: "Effects of exchange rate changes: Marshall–Lerner and the J-curve", tags: ["marshall-lerner", "j-curve", "depreciation effects"], body: `
[def]
**Marshall–Lerner condition** — a depreciation improves the current account only if **PEDexports + PEDimports > 1** (absolute values).
[/def]
[chain]
depreciation: export prices fall abroad, import prices rise at home
value effects: each export earns less foreign currency, each import costs more
volume effects: export volumes rise, import volumes fall
if elasticities sum > 1, volume effects outweigh price effects → balance improves
[/chain]
[def]
The **J-curve** — the time path: the current account *worsens first* (contracts fixed, buyers slow to adjust → elasticities low in the short run), then improves as volumes respond.
[/def]
[diagram:jcurve {} The J-curve: initial deterioration, then improvement as Marshall–Lerner is satisfied over time]
[eval]
- Long-run elasticities usually satisfy M–L; short-run ones often don't.
- Pass-through may be incomplete (exporters price to market); imported-input costs rise, eroding the competitiveness gain (cost-push inflation).
- If trade is invoiced in foreign currency or demand is habit-bound, the J is deeper and longer.
[/eval]
` },

{ id: "11.3.1", title: "Classification of economies by level of development", tags: ["development classification", "developing countries"], body: `
Development classifications look beyond income to structure and welfare:
- **UN categories** — developed economies; economies in transition; developing economies; within these, **Least Developed Countries (LDCs)** flagged by low income + weak human assets + economic vulnerability.
- **HDI ranking** (11.3.3) — very high / high / medium / low human development.
- Informal usage: "high-income/advanced" vs "emerging" vs "low-income developing".
Typical characteristics of lower development: high share of primary-sector employment, rapid population growth, low human capital, weak infrastructure and institutions, dependence on commodity exports, dualism (modern enclave + traditional sector).
[eval]
- Categories hide diversity: "developing" spans near-industrialised economies and fragile states.
- Any threshold is arbitrary; countries hover at boundaries and reclassification has aid/trade consequences.
[/eval]
` },

{ id: "11.3.2", title: "Classification of economies by level of national income", tags: ["income classification", "world bank", "GNI per capita"], body: `
The **World Bank** classifies by **GNI per capita** (Atlas method), thresholds updated annually:
- **Low-income** · **lower-middle-income** · **upper-middle-income** · **high-income**
[chain]
GNI per capita converted to US$
compared to the year's thresholds
country assigned a band — used for lending terms, aid eligibility, analysis
countries "graduate" as they grow (e.g. Bangladesh: low → lower-middle income)
[/chain]
[eval]
- Market exchange-rate conversion understates poor countries' real incomes (PPP adjustment addresses this).
- Averages ignore distribution — an oil state can be "high income" with mass poverty.
- Income is only an *input* to development; hence composite measures (11.3.3).
[/eval]
` },

{ id: "11.3.3", title: "Indicators of living standards and development", tags: ["GDP", "GNI", "NNI", "PPP", "HDI", "MEW", "MPI", "kuznets curve", "living standards"], body: `
## Monetary indicators
[def]
**GDP** — output produced within the country. **GNI** — GDP + net primary income from abroad. **NNI** — GNI − depreciation. Divide by population for per-capita versions; use **PPP** (purchasing power parity) conversion to reflect what money actually buys locally.
[/def]
Issues with monetary comparison:
- excludes non-market/subsistence output and the informal economy (large in low-income countries)
- says nothing about distribution, leisure, quality, or what is produced (defence vs health)
- exchange-rate conversion distorts (hence PPP); data quality varies
- counts environmental depletion as income
## Non-monetary indicators
Life expectancy, infant mortality, literacy, school enrolment, doctors per 1000, access to clean water/electricity — direct welfare measures, free of pricing problems but partial one at a time.
## Composite indicators
- **HDI** — geometric mean of three dimensions: health (life expectancy), education (mean + expected years of schooling), income (GNI per capita, PPP). Simple, comparable; ignores distribution and environment.
- **MEW** (Measure of Economic Welfare) — GDP adjusted: + leisure and household production, − defensive spending and environmental damage.
- **MPI** (Multidimensional Poverty Index) — share of people deprived across health, education and living-standard indicators; captures the *breadth* of poverty rather than income alone.
## Kuznets curve
[diagram:kuznets {} Kuznets hypothesis: inequality rises then falls as income per capita grows]
Inequality first rises with industrialisation (workers shift to the high-wage modern sector unevenly), then falls as education spreads and policy redistributes — an inverted U. Empirically contested: recent decades show inequality rising again in many rich economies.
` },

{ id: "11.3.4", title: "Comparing growth rates and living standards over time and between countries", tags: ["comparison", "growth rates", "living standards"], body: `
## Over time
[chain]
use **real** (constant-price) measures to strip out inflation
divide by population: real GDP/GNI **per capita**
adjust interpretation for distribution changes, quality change of goods, and the informal economy's share
[/chain]
## Between countries
[chain]
convert to a common currency — **PPP** rates, not market rates
market rates understate poor countries (non-traded services are cheap there)
check what averages hide: Gini, poverty rates
supplement with non-monetary and composite indicators (HDI, MPI)
[/chain]
[eval]
- Statistical capacity differs — low-income countries' data have wide error margins.
- Different national accounting conventions and revision cycles.
- Welfare-relevant factors (leisure, safety, climate, political freedom) never enter the accounts — two equal-GNI countries can have very different lives.
[/eval]
` },

{ id: "11.4.1", title: "Population growth and structure", tags: ["population", "birth rate", "death rate", "optimum population", "urbanisation", "dependency"], body: `
[def]
**Birth rate / death rate** — births/deaths per 1000 population per year. **Infant mortality** — deaths under age 1 per 1000 live births. **Net migration** — immigrants − emigrants. Population change = births − deaths + net migration.
[/def]
Causes of change: birth rates fall with income, female education and employment, urbanisation, later marriage and family planning access; death rates and infant mortality fall with nutrition, sanitation, medicine (the demographic transition).
[def]
**Optimum population** — the population size that maximises real GDP per capita given the country's resources and technology; below it the country is under-populated (unused resources), above it over-populated (diminishing returns).
[/def]
[chain]
population structure (age pyramid) drives dependency
high birth rates → young dependents; ageing → old dependents
working-age share determines output per head and fiscal burden
a falling birth rate first yields a "demographic dividend", later an ageing problem
[/chain]
**Urbanisation** — rising share living in cities: agglomeration and productivity gains vs congestion, slums and infrastructure strain; typically accelerates during development.
` },

{ id: "11.4.2", title: "Income distribution: Gini coefficient and Lorenz curve", tags: ["gini coefficient", "lorenz curve", "income distribution"], body: `
[def]
The **Lorenz curve** plots the cumulative % of income received against the cumulative % of the population (poorest first). The further it bows from the 45° line of perfect equality, the more unequal the distribution.
**Gini coefficient** = area between the equality line and the Lorenz curve (A) ÷ total area under the equality line (A+B). Range **0 (perfect equality) to 1 (perfect inequality)**; sometimes ×100.
[/def]
[diagram:lorenz {} Lorenz curves and the Gini ratio A/(A+B)]
[chain]
deeper bow in the Lorenz curve
larger area A
higher Gini
more unequal distribution
[/chain]
[eval]
- A single number: different distributions can share a Gini; Lorenz curves that cross cannot be ranked unambiguously.
- Usually measures *income*, not wealth (wealth is far more unequal), and can miss informal income.
- National Gini hides regional/group differences.
[/eval]
` },

{ id: "11.4.3", title: "Economic structure: employment composition and trade patterns", tags: ["primary sector", "secondary", "tertiary", "pattern of trade", "structural change"], body: `
[def]
**Primary sector** — extraction (agriculture, mining). **Secondary** — manufacturing and construction. **Tertiary** — services.
[/def]
[chain]
development proceeds
labour moves from primary → secondary → tertiary
productivity and wages rise with the shift
low-income economies: majority in agriculture; high-income: services dominate (70%+)
[/chain]
Pattern of trade follows structure:
- Low-income: export primary commodities/raw materials, import manufactures and capital goods — exposure to volatile commodity prices and (arguably) long-run declining terms of trade (Prebisch–Singer).
- Middle-income: manufactured exports (often labour-intensive first — textiles/RMG), rising intra-industry trade.
- High-income: sophisticated manufactures, services exports, technology.
Diversification away from commodity dependence is itself a development objective.
` },

{ id: "11.5.1", title: "International aid", tags: ["aid", "ODA", "tied aid", "humanitarian aid"], body: `
[def]
**International aid** — transfers of resources on concessional terms from governments/multilateral agencies (Official Development Assistance) or NGOs to developing countries.
[/def]
Forms: bilateral vs multilateral; grants vs concessional loans; humanitarian/emergency relief; project aid; programme/budget support; technical assistance; debt relief; **tied aid** (must be spent on donor-country goods).
Reasons for giving: humanitarian concern; historical/colonial links; political and strategic influence; commercial interests (tied aid, future markets); global public goods (health, climate).
Effects and importance:
[chain]
aid fills the savings gap and foreign-exchange gap
finances infrastructure, health, education a poor country cannot fund
raises productive capacity → development
[/chain]
[eval]
- Risks: dependency, corruption/leakage, Dutch-disease pressure on the exchange rate, donor-driven priorities, volatility of flows, tied aid raising costs.
- Evidence is mixed: aid works best with sound institutions and targeted uses (vaccination, schooling); remittances and FDI now dwarf aid for many countries.
[/eval]
` },

{ id: "11.5.2", title: "Trade and investment as engines of development", tags: ["trade", "investment", "export-led growth"], body: `
[chain]
**trade**: specialisation by comparative advantage
larger markets → economies of scale for small economies
export revenue funds imports of capital goods and technology
competition and knowledge spillovers raise productivity
export-led growth (East Asia's route out of poverty)
[/chain]
[chain]
**investment** (domestic + foreign): adds to the capital stock
raises productivity and potential output
embodies new technology; builds human capital via training
"trade, not aid" argument: both are market-driven and scalable
[/chain]
[eval]
- Gains from trade are unevenly distributed; commodity exporters face volatility and possible declining terms of trade.
- Infant-industry argument: temporary protection may be needed before competing openly.
- Investment needs financing (domestic saving, FDI, borrowing — each with risks, 11.5.4–11.5.5) and complementary institutions.
[/eval]
` },

{ id: "11.5.3", title: "Multinational companies (MNCs)", tags: ["multinational companies", "MNC"], body: `
[def]
A **multinational company** — a firm that owns or controls production facilities in more than one country.
[/def]
Activities: establishing subsidiaries/plants abroad (FDI), extracting resources, assembling/manufacturing where costs are low, selling into local markets, repatriating profits, intra-firm trade across borders.
Consequences for host (especially low-income) countries:
[chain]
MNC arrives with capital, technology, management know-how
jobs created; wages often above local average
tax revenue and export earnings rise
local suppliers develop; skills spill over
growth and possibly development
[/chain]
[eval]
- Profits repatriated (GNI < GDP gain); transfer pricing shrinks the tax take; capital-intensive methods may create few jobs.
- Market power can crush local firms; environmental and labour standards may be exploited ("race to the bottom").
- Political influence on weak governments; footloose exit leaves sunk communities.
- Net effect depends on host bargaining power, regulation and linkages to the local economy.
[/eval]
` },

{ id: "11.5.4", title: "Foreign Direct Investment (FDI)", tags: ["FDI", "foreign direct investment"], body: `
[def]
**FDI** — investment by a firm/individual of one country into productive assets in another with a lasting interest and significant control (conventionally ≥10% ownership) — building plants, buying controlling stakes; distinct from portfolio investment (financial assets without control).
[/def]
Consequences for the recipient:
[chain]
capital inflow without creating debt
technology and skills transfer
employment and incomes rise
export capacity and tax base grow
financial account inflow supports the balance of payments
[/chain]
[eval]
- Later profit outflows sit as debits on primary income; incentives offered (tax holidays) erode the fiscal gain.
- May crowd out domestic investors or merely acquire existing assets (no new capacity).
- Concentrated in resource/enclave sectors → limited spillovers; vulnerability to global investment swings.
- Access to FDI depends on stability, infrastructure, institutions — the poorest countries attract least.
[/eval]
` },

{ id: "11.5.5", title: "External debt", tags: ["external debt", "debt crisis", "debt servicing"], body: `
[def]
**External debt** — the stock of a country's liabilities to foreign creditors (governments, IFIs, banks, bondholders), public and private.
[/def]
Causes:
[chain]
persistent current account deficits financed by borrowing
development projects funded by loans (cheap credit eras encourage it)
falls in export prices/commodity revenues → borrowing to bridge
currency depreciation inflates foreign-currency debt burdens
interest compounds — debt grows on itself
[/chain]
Consequences:
[eval]
- **Debt-service burden**: interest + repayments absorb export earnings and tax revenue that could fund health/education/investment — a development drag.
- Debt overhang deters new investment; crises force austerity and IMF programmes with conditionality.
- Default cuts off credit and trade finance; restructuring is protracted.
- But debt used for high-return investment can be self-financing — the *use*, terms and currency of debt decide whether it is a burden.
[/eval]
` },

{ id: "11.5.6", title: "The International Monetary Fund (IMF)", tags: ["IMF"], body: `
[def]
The **IMF** — international institution overseeing the stability of the global monetary system: surveillance of members' economies, lending to countries in balance of payments difficulty, and technical assistance.
[/def]
[chain]
member hits a BoP/currency crisis
IMF lends from quota-based resources
loans carry **conditionality** — fiscal tightening, monetary discipline, structural reforms
intended to restore external balance and repay capacity
[/chain]
[eval]
- Lender of last resort for states prevents disorderly defaults and contagion.
- Conditionality criticised: austerity deepens downturns, one-size-fits-all packages, social costs on the poor, sovereignty concerns; privatisation/liberalisation conditions are contested.
- Governance weighted to rich members (quota votes).
[/eval]
` },

{ id: "11.5.7", title: "The World Bank", tags: ["world bank"], body: `
[def]
The **World Bank** — international institution providing long-term loans, concessional credits and grants for *development*: infrastructure, health, education, agriculture, institutions, poverty reduction. (IBRD lends to middle-income members; IDA gives concessional finance to the poorest.)
[/def]
Contrast with the IMF: the Fund handles short-term macro/balance of payments stabilisation; the Bank finances long-run development projects and programmes.
[eval]
- Cheap long-maturity finance the market won't provide; technical expertise and data (income classifications, 11.3.2).
- Criticisms: project failures and white elephants, environmental/social damage from large schemes, policy conditions mirroring IMF orthodoxy, donor-country dominance.
[/eval]
` },

{ id: "11.6.1", title: "Globalisation: meaning, causes, consequences", tags: ["globalisation"], body: `
[def]
**Globalisation** — the growing integration and interdependence of the world's economies through trade in goods and services, capital flows, migration, technology transfer and multinational production.
[/def]
Causes:
- falling transport costs (containerisation) and communication costs (internet)
- trade liberalisation — GATT/WTO tariff cuts, regional agreements
- capital-market liberalisation; MNC growth and global supply chains
- transition of China, India, ex-Soviet economies into world markets
Consequences:
[chain]
specialisation by comparative advantage deepens
world output and average incomes rise
consumers gain lower prices, greater variety
hundreds of millions lifted from absolute poverty (China, India)
[/chain]
[eval]
- Losers inside rich countries: unskilled manufacturing workers face import competition (structural unemployment, wage pressure).
- Volatility travels: financial crises and supply shocks propagate globally.
- Power of MNCs vs states; tax competition; environmental costs of transport and offshored pollution.
- Gains are uneven between and within countries — global inequality *between* countries has fallen while within-country inequality often rose.
[/eval]
` },

{ id: "11.6.2", title: "Free trade area, customs union, monetary union, full economic union", tags: ["free trade area", "customs union", "monetary union", "economic union", "integration"], body: `
Ascending degrees of economic integration:
| Stage | Internal trade | External tariff | Factor mobility | Common currency/policy |
| Free trade area (FTA) | free | members set their own | no | no |
| Customs union | free | **common** external tariff | no | no |
| Monetary union | free | common | typically yes | single currency & monetary policy |
| Full economic union | free | common | yes | harmonised fiscal & economic policies |
[chain]
FTA keeps tariff sovereignty but needs **rules of origin** to stop imports entering via the lowest-tariff member
customs union removes that problem at the cost of a shared trade policy
monetary union adds exchange-rate certainty but surrenders independent monetary policy
full union approaches a single economy (the EU is furthest along)
[/chain]
Each step trades sovereignty for deeper integration gains — and raises the cost of exit.
` },

{ id: "11.6.3", title: "Trade creation and trade diversion", tags: ["trade creation", "trade diversion", "customs union effects"], body: `
[def]
**Trade creation** — joining a bloc shifts consumption from high-cost domestic production to lower-cost partner production (tariffs removed) → welfare gain.
**Trade diversion** — the common external tariff shifts imports from the *cheapest world* producer to a higher-cost partner producer → welfare loss.
[/def]
[chain]
tariffs on partners abolished
partner goods cheaper than tariff-laden world goods
imports switch to partners
if the partner is the world's least-cost producer → pure creation
if a cheaper non-member is displaced → diversion
net welfare effect = creation − diversion
[/chain]
[diagram:tariff {} Tariff analysis underlies both effects: removing the tariff for partners creates trade; keeping it against cheaper outsiders diverts it]
Diversion is likelier when the bloc is small, external tariffs high, and members are not low-cost producers; creation likelier between large, competitive, similar economies.
` }

];
N11.forEach(n => NOTES.push(n));
