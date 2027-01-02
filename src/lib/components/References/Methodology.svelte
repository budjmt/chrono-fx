<script lang="ts">
	import CurrencyText from '#lib/components/primitives/CurrencyText.svelte';

	/** Open from the start, on the Attributions page. */
	let { open = false }: { open?: boolean } = $props();
</script>

<!-- What a result means, and how it is worked out (docs/spec.md §4.2). -->
<details class="method disclosure" id="methodology" {open}>
	<summary>
		<svg class="disclosure-chevron" viewBox="0 0 16 16" aria-hidden="true">
			<path d="M5 2.5 11 8l-6 5.5z" />
		</svg>Methodology
	</summary>
	<div class="body">
		<h3>What a result is</h3>
		<p>
			An estimate of what an amount, in one place and time, would be worth to someone in another. No
			single figure is the right one: it depends on whose prices you follow. Exchange rates carry
			the amount between currencies, and consumer prices carry it through time.
		</p>

		<h3>Two orders, two questions</h3>
		<dl>
			<dt>Inflate, then convert</dt>
			<dd>
				What would the same things cost in the source currency’s country in the target year, and
				what is that in the other currency? It keeps the point of view of the person who paid.
			</dd>
			<dt>Convert, then inflate</dt>
			<dd>
				What was the amount worth in the other currency at the time, and what would that buy at the
				target year’s prices? It takes the point of view of a visitor changing their own money.
			</dd>
		</dl>
		<p>
			They agree only where the exchange rate moved in step with both countries’ prices. The range
			under a result shows how far apart they are. When both sides are in the same year there is
			nothing to inflate, and the two are the same.
		</p>

		<h3>Which one you see</h3>
		<p>
			“Most accurate” keeps to the payer’s point of view: it inflates, then converts, and converts
			first only where that lacks the data or is rated D, an order of magnitude. Accurate here means
			closest to that question. Its data can be rated lower than the other method’s, and the note by
			the method says when it is.
		</p>
		<p>
			“Most supported” takes whichever method rests on better data, and “inflate, then convert” when
			they are equal. So it can answer a different question from one year to the next.
		</p>
		<p>
			Where neither method can be worked out, both go
			<CurrencyText text="through US prices" glossary />, a rough guide only. Where US prices don’t
			reach either, older money goes <CurrencyText text="through British prices" glossary />,
			England’s being the longest price index there is. Money from before that index is carried to
			England of about 1270 in wheat, or in barley where no wheat price survives.
		</p>

		<h3>Digital assets</h3>
		<p>
			No economy’s prices are set in Bitcoin or the like, so they are never inflated. “Keep, then
			sell” follows a holding: one bitcoin stays one bitcoin, and only its price at the later date
			counts. “Sell, then inflate” takes its price at the earlier date and moves the proceeds
			through time with the prices of the money they are in. A stablecoin goes by its own observed
			price, not an assumed dollar.
		</p>

		<h3>Reference currencies and gold</h3>
		<p>
			<CurrencyText
				text="Past rates are kept against the US dollar. Many before 1914 were quoted in pounds sterling, the main currency of trade then, and are taken to the dollar from there. Either only links two rates to make a cross rate. No currency is treated as keeping its value over time."
				glossary
			/>
		</p>
		<p>
			Nor is gold. While two currencies could both be exchanged for gold, their gold content held
			the rate between them nearly still, and the market rates used here already show that. Over the
			years, though, the price of gold and the price of living have gone separate ways.
		</p>

		<h3>Names of places</h3>
		<p>
			Countries and territories have the names your browser gives them, with a few exceptions.
			Currencies have the names of their time where they are known by them. A name, a list of places
			or a separate entry says where money was used. It takes no side on who a place belongs to.
		</p>

		<h3>What it leaves out</h3>
		<ul>
			<li>
				<strong>Price levels between countries.</strong> Where wages are low, food, rent and services
				usually cost less than the exchange rate suggests, so money goes further there than the result
				says. “Household purchasing power” compares two places by those prices instead.
			</li>
			<li>
				<strong>Incomes.</strong> The result compares what money buys, not how long it took to earn. A
				small sum today may have been a week’s wages.
			</li>
			<li>
				<strong>Who and where.</strong> A price index is an average, often of towns, and what people buy
				changes. The further back, the looser the comparison.
			</li>
			<li>
				<strong>Rates people couldn’t get.</strong>
				<CurrencyText
					text="Under exchange controls the official rate could be far from the one on the street. Those years are rated lower."
					glossary
				/>
			</li>
		</ul>
	</div>
</details>

<style>
	.method {
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
	}
	summary {
		padding: 0.55rem 0.9rem;
		cursor: pointer;
		font-family: var(--serif);
		font-size: 1.05rem;
		font-weight: 600;
	}
	.body {
		padding: 0.6rem 0.9rem 0.9rem;
		border-top: 1px solid var(--border);
		font-size: 0.88rem;
	}
	h3 {
		margin: 0.9rem 0 0.2rem;
		font-size: 0.95rem;
	}
	h3:first-child {
		margin-top: 0;
	}
	p {
		margin: 0.25rem 0;
	}
	dl {
		margin: 0.25rem 0;
	}
	dt {
		font-weight: 600;
	}
	dd {
		margin: 0 0 0.4rem;
	}
	ul {
		margin: 0.25rem 0 0;
		padding-left: 1.1rem;
	}
	li + li {
		margin-top: 0.25rem;
	}
</style>
