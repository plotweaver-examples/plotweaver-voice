# Ship it

## Deploy (Next.js on Vercel), done by you, not the user
1. `npx vercel login`: a browser window opens; the user signs up or logs in (GitHub, Google or email). Wait for them to finish.
2. `npx vercel link --yes` in the project folder to create the project.
3. Add the key without printing it: read `PLOTWEAVER_API_KEY` from `.env.local` and pipe it in, for example `grep '^PLOTWEAVER_API_KEY=' .env.local | cut -d= -f2- | npx vercel env add PLOTWEAVER_API_KEY production`.
4. `npx vercel deploy --prod` and take the live URL from its output.
5. Open the live link and make one real request. If it fails with 401, the variable is missing or misspelled; add it again and redeploy.

Other hosts work the same way: the key goes in the host's environment variables, never in the code.

## Before sharing the link
- Cap text length on every route and rate-limit the routes, since every request uses the account's balance.
- Add sign-in if the link will go somewhere big.
- Add a page title, a description and a share image, so the link looks good when posted.

## Put it in the gallery
Submit it at https://go.plotweaver.app/gallery/submit with:
- a name and one line on what it does
- the languages it speaks
- the live link (public https), and optionally the code and a short demo video
- a wide screenshot of the main screen

The PlotWeaver team reviews each build before it shows. Once it's live, it gets its own page to share.
