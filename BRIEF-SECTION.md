# Handoff: wiring the habit log into Payne's Daily Brief

Give this whole file to whoever is editing the brief. It is self-contained.

---

## 1. Where the data is

- **Google Sheet name:** `Perfect day log` (in the user's Drive, owned by him)
- **Tab to read:** `Log` — *not* `Sheet1`, which is the empty default tab
- The brief already runs with Drive access, so it can open this directly.
  **Do not web-search for any of it.** If the sheet or the `Log` tab can't be
  found, say so and move on — never estimate.
- If name-matching proves flaky, the user can paste the spreadsheet ID from the
  sheet's URL. Keep that ID out of any public repo.

## 2. What the columns mean

One row per logged day, written by the Perfect Day app when he closes a day out.

| Column | Meaning |
|---|---|
| `date` | The day, as text `YYYY-MM-DD` |
| `closed_out` | 1 if he formally closed the day out |
| `top_three_done` | 1 if he **executed** his TOP THREE that day |
| `habit_score` | Habits hit that day |
| `habit_total` | Habits possible (currently 16) |
| `perfect_day` | 1 only if top three done **and** all 16 habits hit |
| `appointments` | Appointments run that day |
| `linkedin_actions` | LinkedIn outbound actions that day |
| `synced_at` | When the app last wrote the row — ignore for reporting |
| `set_top_three_for_next_day` | 1 if, that night, he wrote down the TOP THREE **for the following day** |

**A row exists only for days he logged.** Missing dates are days he did not
log — that absence is the signal, not a gap to smooth over.

**`top_three_done` means executed, not planned** — whether he got that day's
three done.

### ⚠️ The one rule that is easy to get wrong

`set_top_three_for_next_day` is recorded on the night it happens, but it
describes the *next* morning. **To report whether today's three are set, read
YESTERDAY's row.** Reading today's row answers a different question and will
call him out on the wrong day.

- Yesterday's row has `set_top_three_for_next_day` = 1 → today's three are set.
- Yesterday's row has 0 → they are not. Say so.
- Yesterday has no row, or the cell is blank → unknown, not a failure. Blank
  means the day was logged before this column existed. Never report unknown
  as a miss.

## 3. Why this is Section Zero, not a stats block

This section exists to answer one question before the day starts: **am I
drifting?** Design it as a mirror, not a dashboard.

Critically, **do not build it around a streak or a "last 7 days" window.** As
of 16 August 2026 the real data is 7 logged days spread across 39 days, with
the most recent 10 days ago — so a streak reads zero and a 7-day window is
empty. Those framings would print nothing but goose eggs every morning and he'd
start skipping the section. Measure the drift itself instead.

## 4. What to report

Keep it to three or four spoken lines. This runs at the top of the brief, so it
must be fast, factual, and free of lecturing.

**TODAY'S THREE.** Lead with this. Using **yesterday's** row per the rule
above: if they were set, say they are already written and waiting. If they were
not, say that straight — he set no three for today. If unknown, skip this line
entirely rather than guessing.

**LAST LOGGED.** How many days since the most recent row. If it is zero or one
day, say the chain is current. Otherwise state the number of days plainly.

**RECENT RATE.** How many of the last thirty days have a row. Say it as a
count, for example "four of the last thirty days logged."

**WHEN HE SHOWS UP.** Across those logged days: how many had `top_three_done`
equal to one, and the average `habit_score` out of `habit_total`. This is the
counterweight — it reports the quality of the days he does log.

**ONE LINE OF STRAIGHT TALK.** No pep talk, no scolding. If he is current, name
it and move on. If he has drifted, say the number of days and stop. The number
is the message.

If the `Log` tab has no rows at all, write exactly `No habit data synced.` and
move on.

## 5. Tone

Same rules as the rest of the brief: spoken-word style for text-to-speech, no
markdown symbols, section header in capitals. Spell out numbers as words —
"nine point three out of sixteen," not "9.3/16."

Because this lands first thing every morning, resist the urge to grow it. If a
deeper breakdown is ever wanted, it belongs later in the brief, not here.
