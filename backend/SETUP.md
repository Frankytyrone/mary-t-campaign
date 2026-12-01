# Setting up the campaign sheet (about 15 minutes, once)

The canvass app and the count-day tally app send their results to a Google Sheet that the campaign owns. Mary T's campaign room reads the sheet with a secret key. Volunteers can send results but can never read anything back.

## 1. Create the sheet

1. Sign in to the campaign's Google account (not a volunteer's personal account).
2. Go to sheets.google.com and create a blank sheet. Name it "Mary T campaign data".
3. In the sheet, open **Extensions → Apps Script**.
4. Delete the sample code, paste in everything from `Code.gs` (in this folder), and press **Save**.

## 2. Set the two secrets

1. In Apps Script, click the cog (**Project Settings**) on the left.
2. Under **Script properties**, add:
   - `WRITE_TOKEN`: a short word volunteers' links will carry, e.g. `glenswilly47`.
   - `READ_KEY`: a long secret phrase only the campaign room uses, e.g. `six-random-words-like-this-one`. Don't reuse the site password.
3. Save.

## 3. Publish it as a web app

1. Click **Deploy → New deployment**. Under the cog, choose **Web app**.
2. Execute as: **Me**. Who has access: **Anyone**.
3. Click **Deploy**, approve the Google permission prompts (it needs access to this one sheet), and copy the **Web app URL**. It looks like `https://script.google.com/macros/s/…/exec`.

"Anyone" means anyone with the link *and* the write token can add results. Nobody can read without the read key.

## 4. Connect the campaign room

1. Open the campaign room and go to **About & data → Connect apps** (or Canvass → Connecting the phone apps).
2. Paste the web app URL, the write token and the read key. Press **Save and test**.
3. Copy the two volunteer links shown there and send them:
   - Canvassers get the **canvass link**.
   - Count-day tally volunteers get the **tally link**.

When volunteers open the link, the app connects itself. On the phone, they then choose **Add to Home screen** (iPhone: Share button; Android: browser menu) so it opens like an app.

## On count day

- Tally results appear on the **Count day** page within a minute, and it refreshes every minute.
- If the signal at the count centre is poor, the app keeps results on the phone and sends them once it can. Volunteers can also use **Share as a message** to send the figures by WhatsApp or text, and the organiser pastes them into the Count day page.

## Changing things later

- If you edit `Code.gs`, use **Deploy → Manage deployments → Edit → New version**, so the URL stays the same.
- To cut off old links, change `WRITE_TOKEN` and send new links.
- Personal details: the **Contact requests** tab holds people who asked Mary T to get in touch. Delete each row once they've been contacted.
