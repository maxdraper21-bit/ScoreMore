# The 4 Automated Emails

These are sent automatically by `google-apps-script/Code.gs` to everyone the
player added in the Family and Emails onboarding steps. The exact wording
lives in the `sendEmail()` function in that file — edit it there if you want
to change anything below.

**Timing:**
1. Intro — sent right away
2. Reminder — 3 days after signup
3. Second reminder — 6 days after signup
4. Last call — 2 days before the fundraiser closes

**Anyone who donates is automatically removed from the list** — the script
checks the Donations sheet before sending each email and skips (and
permanently stops emailing) anyone whose email already shows up there.

---

### 1. Intro
**Subject:** [Player] is fundraising for [Team] — here's how to help

> Hi [Name],
>
> [Player] is raising money this season for [Team] through ScoreMore, and
> you were listed as someone who might want to support them.
>
> Every donation — big or small — goes directly toward their goal and helps
> the whole team.
>
> You can give here: [personal link]
>
> Thank you for supporting [Player]!
> — ScoreMore

### 2. Reminder (Day 3)
**Subject:** Quick reminder: support [Player]'s fundraiser

> Hi [Name],
>
> Just a friendly reminder that [Player] is still raising money for [Team].
> If you haven't had a chance yet, any amount helps.
>
> Give here: [personal link]
>
> Thanks so much!
> — ScoreMore

### 3. Second Reminder (Day 6)
**Subject:** [Player] is getting closer to their goal

> Hi [Name],
>
> [Player] is getting closer to their fundraising goal for [Team], and every
> bit of support helps close the gap.
>
> Give here: [personal link]
>
> Thank you for considering it!
> — ScoreMore

### 4. Last Call (2 days before close)
**Subject:** Last call — [Player]'s fundraiser closes soon

> Hi [Name],
>
> This is the final reminder — [Player]'s fundraiser for [Team] closes in
> just a couple of days. If you've been meaning to give, now's the time.
>
> Give here: [personal link]
>
> Thank you for everything!
> — ScoreMore

---

Want different wording, a different schedule, or a subject line that feels
more "you"? Just say so and I'll rewrite the templates in `Code.gs`.
