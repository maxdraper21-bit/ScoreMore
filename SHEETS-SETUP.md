# Auto-Logging Donations to a Private Google Sheet

Every real donation will append itself as a new row — no manual entry, and
only people you personally share the Sheet with can see it.

## 0. Security setup (do this first)
Recent update: donor data and admin actions now require a secret key, and
the admin password check happens server-side instead of in the browser.

1. In `Code.gs`, find `var ADMIN_SECRET = 'REPLACE-THIS-WITH-A-LONG-RANDOM-STRING';`
   near the top and replace it with your own long random string (mash the
   keyboard, 30+ characters, doesn't need to be memorable).
2. In Netlify's environment variables, add:
   - `ADMIN_PASSWORD` = whatever password you want to log into admin.html with
   - `SHEETS_ADMIN_SECRET` = the exact same string you put in `ADMIN_SECRET`
     in Code.gs — these two must match exactly, character for character
3. Deploy Code.gs as a new version (Deploy → Manage deployments → pencil
   icon → New version), and redeploy your Netlify site so the environment
   variables take effect.

Without this, `admin.html`'s login won't work at all (it calls a Netlify
function that checks `ADMIN_PASSWORD`), and none of the admin tools (add
team, add player, etc.) will succeed since they now require the secret.

## 1. Create the Sheet
Make a new Google Sheet (any name, e.g. "ScoreMore Donations"). Share it only
with the people who should see donor data — you, Sarah, whoever needs it.

## 2. Add the Apps Script
In the Sheet: **Extensions → Apps Script**. Delete the placeholder code and
paste in everything from `google-apps-script/Code.gs` in this project.
Save it.

## 3. Deploy it as a Web App
In the Apps Script editor: **Deploy → New deployment**.
- Type: **Web app**
- Execute as: **Me**
- Who has access: **Anyone** (this sounds scary, but the URL is a long
  random secret nobody will guess, and it only accepts data — it doesn't
  expose your Sheet's contents to anyone who visits it)

Click Deploy, authorize it with your Google account, and copy the **Web App
URL** it gives you (ends in `/exec`).

## 4. Connect it to your site
In Netlify's environment variables, add:
- `GOOGLE_SHEETS_WEBHOOK_URL` = the Web App URL you just copied

## 5. Connect Stripe to the webhook function
In the Stripe Dashboard: **Developers → Webhooks → Add endpoint**.
- Endpoint URL: `https://YOUR-SITE.netlify.app/.netlify/functions/stripe-webhook`
- Event to send: `checkout.session.completed`

Stripe will show you a **signing secret** (starts with `whsec_...`) — add
that to Netlify's environment variables as `STRIPE_WEBHOOK_SECRET`.

## 6. Test it
Make a test donation (using Stripe's test card `4242 4242 4242 4242`) and
check that a new row shows up in your "Donations" tab within a few seconds.

## 7. See live numbers in admin.html
Open `admin.html`, log in, and paste your Web App URL (the same one from
step 3) into the "Connect" box near the top. It'll switch every stat, roster
number, and donor list from demo data to your real numbers — including a
"Your Take (5%)" card showing 5% of total donations raised. It remembers the
URL for next time.

## 8. Log contacts and turn on the 4 automated emails
Open `family.html` and `step2.html` and paste your same Web App URL into the
`SHEETS_WEBHOOK_URL` constant near the top of each file's `<script>` block
(currently set to `''`). Every family member and network contact a player
adds during sign-up will then be logged to a new "Contacts" tab automatically.

To turn on the emails themselves:
1. In the Apps Script editor (same project as `Code.gs`), click the clock
   icon on the left (**Triggers**) → **Add Trigger**
2. Function to run: `sendFundraisingEmails`
3. Event source: **Time-driven** → **Day timer** → any time that works for you
4. Save

From then on, it checks the Contacts sheet once a day and sends whichever of
the 4 emails is due to each contact — skipping (and permanently stopping)
anyone who's already donated. See `EMAIL-TEMPLATES.md` for the exact wording
of all 4 emails.

## 9. Adding a new team later
Once your Sheet is connected, adding a team is self-serve — no new files, no
asking me to build anything:

1. Open `admin.html`, log in, and make sure your Google Sheet is connected
   (the box near the top)
2. Scroll to **"Add a New Team"**
3. Fill in the team name, fundraising goal, and positions (comma separated)
4. Click **"Add Team & Get Link"**

That's it — the team is now stored in a "Teams" tab in your Sheet, and you
get a link like `join.html?team=girls-volleyball` to hand out to that team's
players. It works immediately: players can sign in or create an account,
and their account gets tagged to that specific team, fully separate from
every other team's data.

**One thing this doesn't do automatically:** it doesn't build that team's
public fundraiser page or individual player pages (the pages donors actually
see and give through) — those still need to be built once real players have
signed up, the same way the first 4 teams were. Come back once a team has
real signups and I'll build those out.

## What you'll see in the Sheet
Every completed donation logs: timestamp, team, player, donor's first/last
name, whether they opted to be shown publicly, their email, the amount, and
a Stripe session ID (useful if you ever need to look a transaction up in
the Stripe Dashboard directly).

Every contact a player adds logs: timestamp, team, player, their personal
link, the contact's name/email/relationship, which of the 4 emails have
been sent to them, and whether they've since donated.

## A note on organization
Keep `admin.html` too — it's the fastest way to check totals at a glance
from your phone. Think of it as your live dashboard, and the Sheet as your
permanent, more powerful record for anything beyond a quick glance:
sorting, filtering, custom formulas, sharing with a booster club treasurer,
year-over-year comparisons, etc.
