# Yahweh Is Speaking

YIS is a Scripture ministry site built with Next.js, TypeScript, and Tailwind CSS. The first phase includes the homepage, The Word archive, and two weekly collections.

## Local development

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck`, and `npm run build` before sharing changes. The build exports static files to `out/`.

## Weekly updates

Edit `app/collections.ts`. Add a collection with a unique, lowercase, hyphenated slug, a title, a summary, a ministry reflection, and its Scripture references and YouVersion passage IDs. Set `featuredCollection` to the entry that should appear on the homepage. The current featured collection is The Living Word.

Fill in `ministryProfiles` for homepage social accounts and the collection’s `social` map for direct links to related posts. Add real purchasing URLs to `products`. The template displays these links directly, so readers can open posts whether or not an embed is available. Replace the labeled logo placeholder in `app/layout.tsx` with the supplied WORD and sword asset when available.

## Public URLs and hosting

The Word uses `/the-word/` and `/the-word/<slug>/`. Keep published slugs active. If a URL changes, provide a permanent redirect from its old path. Add absolute canonical metadata when the ministry domain is confirmed. Generate production merchandise QR codes only after domain confirmation and test scans from printed samples before approval.

The source can be saved in a GitHub repository. If hosting through GitHub Pages under a repository subpath, configure the Next.js base path before deployment. The current export assumes the site is served at the domain root. A later Prayer Wall needs a backend and moderation before submissions can go live.
