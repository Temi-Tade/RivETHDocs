<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import {
		ALCHEMY_URL,
		DEFAULT_ORIGIN,
		getSeoForPath,
		REPO_URL,
		RIVETH_VERSION,
		ROUTE_SEO,
		SITE_NAME
	} from '$lib/seo';

	const seo = $derived(
		(page.route.id ? ROUTE_SEO[page.route.id] : undefined) ?? getSeoForPath(page.url.pathname, base)
	);

	const origin = $derived(
		page.url.origin.includes('sveltekit-prerender') ? DEFAULT_ORIGIN : page.url.origin
	);

	const canonicalUrl = $derived(`${origin}${page.url.pathname}`);
	const ogImagePath = $derived(seo.ogImage ?? '/images/RivETH.png');
	const ogImageUrl = $derived(`${origin}${base}${ogImagePath}`);
	const ogImageAlt = $derived(seo.ogImageAlt ?? 'RivETH Ethereum smart contract toolkit');

	const structuredData = $derived.by(() => {
		if (seo.isHome) {
			return JSON.stringify({
				'@context': 'https://schema.org',
				'@type': 'SoftwareApplication',
				name: 'RivETH',
				alternateName: 'RivETHKit',
				softwareVersion: RIVETH_VERSION,
				applicationCategory: 'DeveloperApplication',
				operatingSystem: 'macOS, Linux, Windows',
				description: seo.description,
				url: canonicalUrl,
				codeRepository: REPO_URL,
				sameAs: [REPO_URL, ALCHEMY_URL],
				license: 'https://opensource.org/licenses/MIT',
				author: {
					'@type': 'Person',
					name: 'Temiloluwa Akintade',
					url: 'https://github.com/Temi-Tade'
				},
				offers: {
					'@type': 'Offer',
					price: '0',
					priceCurrency: 'USD'
				}
			});
		}

		return JSON.stringify({
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'TechArticle',
					headline: seo.title,
					description: seo.description,
					url: canonicalUrl,
					image: ogImageUrl,
					proficiencyLevel: 'Beginner to Intermediate',
					dependencies: 'Node.js, Hardhat, Solidity (solc)',
					version: RIVETH_VERSION,
					author: {
						'@type': 'Person',
						name: 'Temiloluwa Akintade',
						url: 'https://github.com/Temi-Tade'
					},
					isPartOf: {
						'@type': 'WebSite',
						name: SITE_NAME,
						url: `${origin}${base}/`
					}
				},
				{
					'@type': 'BreadcrumbList',
					itemListElement: [
						{
							'@type': 'ListItem',
							position: 1,
							name: 'Home',
							item: `${origin}${base}/`
						},
						{
							'@type': 'ListItem',
							position: 2,
							name: 'Documentation',
							item: `${origin}${base}/docs`
						},
						...(page.url.pathname !== `${base}/docs`
							? [
									{
										'@type': 'ListItem',
										position: 3,
										name: seo.title.split('–')[0].trim(),
										item: canonicalUrl
									}
								]
							: [])
					]
				}
			]
		});
	});
</script>

<svelte:head>
	<title>{seo.title}</title>
	<meta name="description" content={seo.description} />
	<meta name="keywords" content={seo.keywords.join(', ')} />
	<meta name="author" content="Temiloluwa Akintade (Temi-Tade)" />
	<meta
		name="robots"
		content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
	/>

	<link rel="canonical" href={canonicalUrl} />
	<link rel="sitemap" type="application/xml" title="Sitemap" href="{base}/sitemap.xml" />
	<link rel="alternate" type="text/plain" title="LLMs Documentation Index" href="{base}/llms.txt" />
	<link
		rel="alternate"
		type="text/plain"
		title="LLMs Full Documentation"
		href="{base}/llms-full.txt"
	/>

	<!-- OpenGraph -->
	<meta property="og:type" content={seo.isHome ? 'website' : 'article'} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={seo.title} />
	<meta property="og:description" content={seo.description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={ogImageUrl} />
	<meta property="og:image:alt" content={ogImageAlt} />

	<!-- Twitter / X -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={seo.title} />
	<meta name="twitter:description" content={seo.description} />
	<meta name="twitter:image" content={ogImageUrl} />
	<meta name="twitter:image:alt" content={ogImageAlt} />

	<!-- Schema.org JSON-LD -->
	<svelte:element this={'script'} type="application/ld+json">{structuredData}</svelte:element>
</svelte:head>
