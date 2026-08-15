# Connecting Real Stripe Payments

Your `donate.html` page already tries to call a live checkout endpoint first,
and only falls back to the demo `payment.html` page if that endpoint isn't
reachable yet. Once you complete the steps below, real donations will start
flowing through Stripe automatically — no further changes to `donate.html`
are needed.

## 1. Create your Stripe account
Go to stripe.com and sign up. You'll need to verify your identity and connect
a bank account for payouts (routing + account number, or an instant link —
takes about 10–15 minutes). Decide up front whose bank account this is tied
to (yours, a booster club account, etc.) — worth a quick check with the school's
athletics/booster office if one exists.

Start in **test mode** first — Stripe gives you a separate set of test keys
so you can try the whole flow with fake card numbers before any real money
is involved.

## 2. Turn on Apple Pay / Google Pay (optional but recommended)
In the Stripe Dashboard: **Settings → Payment methods**, enable Apple Pay
and Google Pay. They'll then show up automatically on the Stripe checkout
page for eligible visitors — no code changes needed on your end.

## 3. Host this site somewhere that runs the function
The `/netlify/functions/create-checkout-session.js` file needs a real host
to run on — it can't run from a downloaded zip. Netlify's free tier works
well and deploys straight from this project folder:

1. Create a free account at netlify.com
2. Drag-and-drop this whole project folder onto Netlify (or connect it to a
   GitHub repo, if you'd rather)
3. In **Site settings → Environment variables**, add:
   - `STRIPE_SECRET_KEY` = your Stripe secret key (starts with `sk_test_...`
     while testing, `sk_live_...` once you're ready to go live)
4. Deploy

## 4. Test it
Visit your live Netlify URL, go through a donate flow, and use one of
Stripe's test card numbers (e.g. `4242 4242 4242 4242`, any future expiry,
any 3-digit CVC). You should land on Stripe's real hosted checkout page and
see the test payment appear in your Stripe Dashboard.

## 5. Go live
Swap the `STRIPE_SECRET_KEY` environment variable to your live secret key.
That's it — no code changes needed.

## Adding new players later
Nothing extra to do. The function creates a checkout session for whatever
player name and amount is passed to it, so as soon as a new player's page
exists on the site, their donate button works with Stripe automatically.

## Notes
- `success_url` currently points to `thank-you.html`, which doesn't exist
  yet — let me know if you'd like a real thank-you/confirmation page built.
- The `payment.html` demo page still exists as a fallback and can be
  deleted once Stripe is confirmed working.
