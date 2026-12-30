# Mohammed Shaad N · Portfolio

[shaadn.in](https://www.shaadn.in/) is my portfolio for full-stack and AI engineering. The index pairs a short profile with an interactive gallery. The Projects tab lists my contributions and links to each app or repository. Stack lets visitors filter tools by project and open the work behind each example. About covers my experience and training.

| Project | Focus |
| --- | --- |
| [Relay](https://relay.shaadn.in) | Visual workflow editor, AI generation and human approval |
| [Groven](https://groven.in) | Client portals, chat and billing |
| HireD | Driver and trip management APIs and documentation |
| [MetUps](https://github.com/shaad4/metups-microservice) | Event search, RSVPs and live notifications |
| [Shoeverse](https://github.com/shaad4/shoeverse-ecommerce) | Footwear storefront, checkout and store management |
| [Loop](https://github.com/shaad4/loop-synthetic-user-agent) | AI agent for browser testing, with [session and report screenshots](https://github.com/shaad4/loop-synthetic-user-agent#screenshots) |

## Local development

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site uses the Next.js App Router, React, TypeScript, Tailwind CSS, CSS Modules and locally hosted Inter and Shantell Sans. The [handwritten font](src/app/fonts/OFL.txt) is subset for the prompts and Kerala captions. Include any new characters in the subset when editing those lines.

### Interactive details

- Interface sounds are enabled on the first gesture. The speaker button saves a mute preference locally. Clicks, kicks and block breaks use short Web Audio effects.
- Profile and project links reveal destination icons on hover or keyboard focus.
- Tap the pixel portrait to see a short tech fact and its source. On mobile, the portrait waves in place of the desktop **Did you know?** prompt. Reduced motion keeps the hand still. Tap again or choose **Next fact** for a random fact. Each card appears once per round, even if the bubble is closed and reopened. Press Escape, select the close button or tap outside to dismiss it.
- In the Kerala footer, tap the houseboat to sail or the lighthouse to switch scenes. Hold anywhere for about half a second to blast up to 13 connected blocks, or press firmly on a pressure-sensitive device. Space and Enter trigger the effect from the keyboard. Each crater starts refilling from its edges after 10 seconds. Overlapping blasts keep separate repair times. Scrolling cancels a hold. A completed break triggers a short pulse where the browser supports vibration.
- Three successful blasts less than four seconds apart reveal **Shootout**. Keep holding for all three or start a new hold for each blast. Each streak earns one five-kick round. Closing the dialog or choosing **Done** spends the reward. Another streak unlocks a new round.
- In the shootout, tap anywhere in the net to shoot, or hold and drag to aim a more powerful strike. The ring fills in 0.7 seconds. On a keyboard, switch targets with the arrow keys, press Enter for a quick shot or hold Space and release to shoot. A green check marks a goal and a red cross marks a save. Five goals earn a trophy, confetti and applause when sound is on.
- Reduced motion keeps the keeper still between shots, skips confetti and disables flying fragments and vibration during blasts.

### GitHub activity

The [calendar API](src/app/api/github-graph/route.ts) requests the last year of contributions for `shaad4`. Set `GITHUB_TOKEN` on the server to use GitHub GraphQL. Without a token, local and preview builds read the public calendar via [GitHub Contributions API](https://github-contributions-api.jogruber.de/). Responses are validated and the upstream data is cached for an hour. If the calendar is unavailable, visitors can still follow the GitHub profile link.

Weekly mode plots the sum of each week returned by the API and marks the busiest week. Drag or use the arrow keys to inspect the ridge. Daily mode keeps the full calendar available.

### Contact postcard

The profile and footer open the same [contact form](src/components/sections/Postcard.tsx) at `/#connect`. The draft stays in memory while you browse the page. Configure these server-side environment variables for [Resend](https://resend.com/) delivery.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Authorizes email delivery |
| `CONTACT_EMAIL` | Destination inbox |
| `FROM_EMAIL` | Sender address on a verified domain. Defaults to the Resend testing address |

The form sends directly through `/api/contact` and keeps the draft if delivery fails. **Local development and previews can deliver real email.** When credentials are missing on localhost, a Cloud preview or a Vercel preview, the server forwards a validated note to the live portfolio at `https://www.shaadn.in/api/contact`. It never retries a failed send through another service. Production requires both `RESEND_API_KEY` and `CONTACT_EMAIL`. Keep credentials server-side.

## Daily facts

The portrait draws from ten locally bundled facts each day. The selection rotates at midnight in Kerala (UTC+05:30), even without a network connection. An open page keeps the current card visible until the next tap.

On the first request each day, [the facts endpoint](src/app/api/facts/route.ts) checks the MIT News AI research feed and Hugging Face model statistics. It adds up to three dated findings and a different model’s average download rate over the last 30 days. The endpoint needs no API keys or scheduled job. Browser and CDN caches expire at midnight. If either source fails, the other still works and the response is cached for at most 15 minutes.

Run `node --experimental-strip-types --test tests/tech-facts.test.mjs` on Node.js 22.13+ or 24 to check rotation, repeat prevention and source filtering.

## Editing the portfolio

- Update links and project descriptions in [portfolioData.ts](src/data/portfolioData.ts). The intro and biography live in [Hero](src/components/sections/Hero.tsx) and [About](src/components/sections/About.tsx).
- Keep the résumé at [its existing URL](public/Mohammed_Shaad_N_Resume.pdf) to preserve links.
- Edit the avatar’s facts and source links in [techFacts.ts](src/data/techFacts.ts).
- Add or change project examples for each skill in [stack.ts](src/data/stack.ts).
- [Cover](src/components/ui/Cover.tsx) draws the interactive gallery artwork. [ProjectVisual](src/components/ui/ProjectVisual.tsx) renders each project’s interactive demo. These use local sample data. Set `listOnly` on projects like Shoeverse to include them in Projects without changing the five index tiles.
- [ProjectDetail](src/components/sections/ProjectDetail.tsx) supplies both the in-page preview and the standalone `/work/[slug]` page. Opening a project from the homepage retains the current tab. Reloading the URL shows the full page with engineering notes expanded.

## Before publishing

Run `npm run lint`, `npm run build` and `npm start`. Check the gallery and list on desktop and mobile. Test direct project links, browser Back, Escape and mobile swipe dismissal. Verify the résumé, theme switch, postcard validation and both contribution views. Mock the contact API when testing so no real emails are sent. Use the arrow keys to explore tabs and dates, and check reduced motion.
