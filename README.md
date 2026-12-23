# Muaz Bhutta: website

Website of Muhammad Muaz Bhutta, AI automation developer and IT specialist. It has services, client work, a page for employers, Arabic pages and an AI assistant.

## Change the words

All text is in `content.mjs`. The pages, the search data and the assistant read the same file, so a fact is changed once.

## Run it

```bash
npm run build   # makes dist/
npm test        # checks every page, link, title and the assistant
npm start       # http://localhost:3000
```

No packages are needed. Node 20 or newer. After changing a page title, run `npm start` on port 3001 and `node tools/og.cjs` to redraw the share images (this one needs Playwright).

## Put it live on Vercel

1. Import this repository. The settings come from `vercel.json`.
2. In Settings, Environment Variables, add:

| Name | Needed | What it is |
| --- | --- | --- |
| `GEMINI_API_KEY` | For the assistant | Key from Google AI Studio. Without it, the assistant gives ready-made answers. |
| `GEMINI_MODEL` | No | A model to try first. If a model is retired, the next one in the list is used. |
| `SITE_URL` | When you add a domain | The public address, for example `https://example.com`. Until then the Vercel address is used. |

3. Redeploy after changing a variable.
4. Add the site to Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.

App screens show the real products, filled with sample data.
