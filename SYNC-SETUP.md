# Connecting Perfect Day to your morning brief

One-time setup, about five minutes. You do this on a computer; the last step is on your phone.

Your habit data lives on your phone. Your morning brief runs in the cloud at 4:00 AM. This
gives them a shared meeting place: a private Google Sheet that the phone writes to and the
brief reads from.

---

## Step 1 — Make the sheet

1. Go to **https://sheets.new** (this creates a blank Google Sheet).
2. Click the title at the top left and give it a name you'll recognise — the
   current one is **Perfect day log**. Whatever you choose, the brief has to be
   told that exact name, so if you rename the sheet later, update the brief too.
   The script writes into a tab called **Log**, which it creates by itself.

## Step 2 — Add the code

3. In the menu bar: **Extensions → Apps Script**. A new tab opens.
4. You will see a small code box containing `function myFunction() {}`. Select all of it and
   delete it.
5. Open `sync.gs` from this folder, copy everything in it, and paste it into that empty box.
6. Press **Cmd+S** to save.

## Step 3 — Publish it

7. Click **Deploy** (blue button, top right) → **New deployment**.
8. Click the gear icon next to "Select type" → choose **Web app**.
9. Fill in:
   - Description: `Perfect Day sync`
   - Execute as: **Me**
   - Who has access: **Anyone**
10. Click **Deploy**.

> **About "Anyone":** this is required so your phone can send data without logging in every
> night. Be straight about what that means: the resulting web address is write-only — it
> accepts new days and never hands your history back — but anyone holding that address could
> write junk days into the sheet. So treat the `/exec` link like a house key: don't post it,
> screenshot it, or paste it into a chat. It is deliberately kept out of the app's public
> source and out of your backup files.
>
> The script can only touch this one spreadsheet. It can never reach the rest of your Drive.
>
> If a sync link ever gets loose, revoke it: Apps Script → **Deploy → Manage deployments →
> Archive**, then create a new deployment and reconnect the phone with the new address.
> And only ever paste a link you generated yourself — a link someone sends you could point
> at their sheet, not yours.

11. Google will ask you to authorize. Click **Authorize access** → pick your Google account →
    click **Advanced** → **Go to Perfect Day sync (unsafe)** → **Allow**.
    (Google shows that warning for every personal script that isn't published to their store.
    You are approving code you just pasted in yourself.)
12. Copy the **Web app URL**. It ends in `/exec`. Keep it handy.

## Step 4 — Connect your phone

13. Open Perfect Day on your phone → **Review** tab → **🔗 Connect to my morning brief**.
14. Paste the URL and confirm.

You should see "Connected ✓" and a confirmation that your days were sent. Check the Google
Sheet — your history should be sitting in it.

---

## After that

Nothing. Every time you close out a day, it goes to the sheet automatically. If your phone is
offline, it holds the day and sends it next time you open the app.

**To check it's working:** the Review tab shows "Everything sent" when it's current, or
"N days waiting" if something hasn't gone through yet.

**To stop syncing:** Review tab → Disconnect. Your data stays on your phone either way.
