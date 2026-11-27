# GlowNest Beauty — content rules

Owner and editor: **Ranu Mashram**. Site language: **English only** (worldwide audience).

## Ranu's rules — check every turn

1. **Wait for her three inputs**: affiliate link + content details + image. Do not invent a product post without them.
2. **One post per message**: ~500 words (480–560), attractive magazine style, English only.
3. **Affiliate link is used exactly as given** — no shortening, cloaking, redirects or reusing an old link. Buttons keep `rel="nofollow sponsored noopener"`.
4. **No invented numbers** — no prices, discounts, ratings, review counts, badges or guarantees. Only what the brand page or Ranu says, and brand claims are attributed.
5. **Take the theme, never the content** — do not copy text, layout or assets from other sites; the rose/cream GlowNest style stays.
6. **Ranu Mashram is the owner/author everywhere** (posts, about, footer, disclosure).
7. **Language**: site content in English, chat replies in Hinglish.
8. **SEO is part of writing, not an extra step** — every post must follow the SEO checklist below (see “SEO rules”).
9. **After writing**: build, confirm the page returns 200, and show her the post link + word count.
10. **AdSense-ready by default**: every new post and page must pass the AdSense rules below — original content, honest claims, working disclosures, no ad tricks. Ads themselves are only added after Google approves the account.

## SEO rules (every post, every time)

The goal: Google/Bing me page jaldi crawl aur rank ho. Build already generates `sitemap.xml`, `robots.txt`, canonical tags and Article schema — the writer's job is the on-page part:

- **One primary keyword per post**, natural English phrase people actually search (e.g. "monsoon skincare routine", "face serum under 300"). No keyword stuffing, no repeated exact-match phrases.
- **Keyword placement**: in the title, the `h1`, the first 100 words, one `##` subhead, and once in the excerpt.
- **Title**: 50–60 characters, readable, no clickbait, no ALL CAPS.
- **Excerpt / meta description**: 140–160 characters, includes the keyword, ends with a reason to click.
- **Slug**: short, English, kebab-case, 3–6 words, keyword first. Never change an existing slug (it breaks ranking and links).
- **Tags**: 3–6 short tags, no duplicates, no brand names for restricted stores.
- **Structure**: 4–6 `##` subheads written as questions or benefits, short paragraphs, at least one list or callout, 480–560 words.
- **Internal links**: 2–3 links to related GlowNest posts or the shop page, with descriptive anchor text (not "click here").
- **Image SEO**: descriptive file name, and `alt` text that describes the picture — no keyword dumping.
- **Freshness**: one post = one topic; do not publish two posts targeting the same keyword.
- **Restricted brands (Purality/DigiStore24)**: no brand or product name in the title, slug, tags or meta — target the educational keyword only.
- Technical side is automatic at build time: canonical URL, `og:`/Twitter tags, `BlogPosting` JSON-LD, `sitemap.xml`, `robots.txt`. After deploy, submit the sitemap once in Google Search Console and Bing Webmaster Tools.
- Never promise rankings or a timeline — indexing depends on Google.

## The standing workflow

Ranu sends three things:

1. An **affiliate link** (exact URL, with her affiliate ID).
2. **Content details** — product name, ingredients, benefits, offer, or the brand's page/notes.
3. An **image** (file or a link to an attractive product image).

For every such message, write **one new blog post of about 500 words** (target 480–560), in an attractive, readable magazine style, and publish it on the site:

- Add a post object to `src/data/posts.mjs` (slug, title, category, date, readTime, image, excerpt, tags, `deal`, body).
- Add the `deal` block so the product box with the affiliate button appears under the hero image:
  `deal: { store: "<store key>", title, image, link: "<exact affiliate link>", note }`.
- Put the image in `assets/images/` (keep the file name short and descriptive; WebP/JPEG are both fine).
- If it is a new store or brand, add an entry to `SITE.stores` in `src/data/site.mjs` and a `.store-<key>` / `.btn-store.store-<key>` colour in `assets/css/style.css`.
- Run `"$FREEBUFF_BUN" build.mjs` and confirm the new page returns 200.

Never reuse an affiliate link from another post, and never shorten, cloak or redirect it. Every affiliate button keeps `target="_blank" rel="nofollow sponsored noopener"`.

## Honesty rules (do not break these)

- No invented prices, discounts, star ratings, review counts, "Amazon's Choice"-type badges, guarantees or awards. Only facts that come from the brand page or from Ranu.
- Brand claims are **attributed**, e.g. "the brand cites a 78% increase in eight weeks" — never stated as this blog's own finding.
- No medical claims. A supplement post must say it is not medicine, results vary, and a dermatologist/doctor should be consulted for sudden or patchy hair loss, during pregnancy or while on medication.
- Affiliate disclosure stays on the page (the site footer, shop page and disclosure page already carry it; add a line in the post when the post is built around one product).
- Never copy paragraphs from a brand page. Read it, then write original text.

## Store-specific restrictions

- **Purality Health / DigiStore24** terms forbid brand bidding, branded keyword/SEO targeting, coupon codes and "review site" framing. Keep these posts educational (hair thinning, ingredients, routine), mention the product naturally, and do not put the brand or product name in the slug or title.

## AdSense rules (every post, every page)

The site is built to pass Google AdSense review and stay in good standing. These rules apply to every post, page and future edit — they are not a one-time setup step.

### What may be published

- Beauty, skincare, hair care, makeup, budget finds and blogging tips only. That is the whole site.
- Every post is original writing in Ranu Mashram's voice: 480–560 words, one topic, real detail. Never publish spun, scraped, AI-padded or filler text, and never a post that is only a product box plus two lines.
- Never copy paragraphs, product descriptions or images from brand pages, marketplaces or other blogs. Write from the facts and use the image Ranu supplies (or one we have the right to use).
- No adult, violent, hateful, weapons, gambling, drug, hacking, fake-news or pirated-content topics — not even as a passing reference.
- No medical claims, cures, "miracle", "guaranteed results" or invented numbers (prices, ratings, review counts, badges). This backs up the honesty rules above.
- No clickbait titles or images that the post does not deliver on.

### Layout and ads

- Ads are never disguised as navigation, buttons, images, article text or the affiliate/deal box.
- At most two or three ad units per page, placed so the article stays readable: one after the intro, one mid-article, one near the end. No ads stacked at the top of the page.
- No pop-ups, interstitials, auto-refreshing or auto-redirecting ads, sticky ads that cover text, or "click the ad to support us" requests.
- No ads on thank-you, error, empty-search, contact-success or mostly-empty pages. Those pages stay ad-free.
- Never click our own ads, never buy traffic, never use click exchanges, and never ask readers to click ads.

### Pages that must stay live and linked

- About (owner and editor: Ranu Mashram), Contact with a working email, Privacy Policy, Affiliate Disclosure, medical and copyright disclaimer, and the cookie consent banner.
- The Privacy Policy must name Google AdSense and describe advertising cookies, third-party vendors and the opt-out links. Update it the same day any new script (analytics, pixel, ad network) is added.
- The consent banner must appear for a visitor who has not chosen yet, remember the answer, and no ad or analytics script may load before consent where consent is required (EEA, UK, Switzerland).
- Footer links to Privacy Policy and Affiliate Disclosure are never removed, hidden or renamed to something readers cannot find.

### After approval

- Create `ads.txt` in the site root with exactly one line: `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`, replacing the X's with the real publisher ID from the AdSense account. Never invent an ID and never leave the placeholder live.
- Keep `robots.txt` and `sitemap.xml` intact, and submit each new post in Search Console.
- Re-check older posts after a policy change: disclosure line, affiliate `rel`, image rights, medical disclaimer.

### Before applying

- At least 15 published posts with real topics, all policy pages live, no broken links, and a layout that reads well on a phone. Google decides the outcome — never promise approval or a timeline.

## Style

- Short paragraphs, `##` subheads (rendered as `<h2>`), one callout or list per section, plain English, no hype words like "miracle" or "guaranteed".
- End with a soft, honest CTA — never pressure.
- Keep the rose/cream beauty theme; do not copy text or design assets from other sites.
