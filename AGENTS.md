# YIS — Yahweh Is Speaking

## Mission and identity
Encouraging and empowering Christians through God's Word, visually.
Hero: **YAHWEH IS SPEAKING.** / **Are you listening?**
Use Scripture accurately, with NIV references and YouVersion links. Preserve the existing WORD and sword logo when provided.

## Website requirements
Build a simple, mobile-first, accessible ministry website. Use deep teal, emerald green, white and black; modern minimalist typography and generous spacing.
- Home: Scripture-driven introduction, featured weekly collection, social links.
- The Word: archive and permanent detail page for each weekly theme, containing Scripture, ministry message, related Instagram, TikTok and Facebook posts, and related merchandise.
- Prayer Wall: prayer submissions and approved public requests. Keep personal information private; moderate submissions before publication.
- YIS Store: showcase Printify products and link to actual purchasing pages.

## Core QR workflow
Each merchandise design belongs to a weekly collection. Generate a high-resolution QR code pointing to that collection's permanent canonical URL under the ministry's own domain. Never recycle or delete published slugs; retain redirects if necessary. Scanning a shirt should open its collection directly without login. Test printed QR readability before approving merchandise. Do not generate production QR codes until the domain is confirmed.

## Initial content
- The Living Word: Hebrews 4:12, Psalm 119:105, Isaiah 55:11.
- The Power of God's Word: Psalm 119:89, Psalm 33:6, 2 Timothy 3:16; Nehemiah 8:10 (His joy, your strength).
Use actual social post URLs and product links when supplied; do not invent them. Provide link fallbacks if social embeds fail.

## Proposed stack (not finalized)
Next.js, TypeScript, Tailwind CSS, Vercel. Start with local structured collection data; consider Supabase for prayer requests and content management when needed. Use Printify storefront links initially unless API integration is approved. Keep dependencies minimal.

## Development workflow
Inspect the workspace first. Present a concise implementation plan and ask before selecting a materially different stack. Build the homepage and collection template first, followed by store and prayer wall. Use placeholders clearly labeled for unavailable logo, social links and products. Do not invent credentials, domain, or live integrations. Keep secrets out of source control. Run relevant lint, build and tests; report failures. Do not deploy or purchase services without approval. Maintain a README documenting setup and content updates.
