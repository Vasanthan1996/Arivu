# Arivu website + portal: setup guide

This folder is the complete website plus the backend for the student, faculty and admin portal.
Your Google Sheet is the database. Everything runs on free Google and Vercel plans.

```
index.html, courses/  generated HTML for the home page and all programs
assets/               site styles, catalogue, app, public data and interactive tools
scripts/              HTML template and static page generator
img/                  photos
favicon.svg           browser-tab icon
robots.txt, sitemap.xml
apps-script/Code.gs   the backend. This goes into your Google Sheet, NOT into GitHub
SETUP.md              this guide
```

Do the steps in this order. Step 1 must be finished before step 2. Otherwise the new website will talk to the old script, and logins will fail.

---

## 1. Update the Google Apps Script (about 5 minutes)

Your website already points to your existing script URL (`…/macros/s/AKfycbxP9TX…/exec`). We keep that URL and only replace the code behind it.

1. Open your Google Sheet, then click **Extensions → Apps Script**.
2. Open `Code.gs`, select everything (Ctrl+A) and delete it.
3. Open `apps-script/Code.gs` from this folder in Notepad, copy everything, and paste it into the editor.
4. Near the top, change the first admin login:
   ```js
   var SETUP_ADMIN={name:"Admin",email:"admin@arivu.in",password:"Change-Me-123"};
   ```
   Use your own email and a strong password.
5. Click **Save** (disk icon).
6. In the toolbar's function dropdown, choose **setup**, then click **Run**. Google asks for permission the first time: click **Review permissions**, choose your account, then **Advanced → Go to (project) → Allow**.
   The log should say *"Admin account created for …"*. Your Sheet now has these tabs:
   Users, Sessions, Batches, Enrollments, Attendance, Topics, Recordings, Notes, Events, Leaves, Certificates, Leads.
   Existing leads stay where they are. A Status column is added.
7. Publish the new code **without changing the URL** (do this every time you get a new Code.gs, including this update for course certificates):
   **Deploy → Manage deployments → pencil icon (Edit) → Version: New version → Deploy**.
   Keep *Execute as: Me* and *Who has access: Anyone*.

> Do not use "New deployment". That creates a different URL, and the website would no longer reach your Sheet.
> If you ever do get a new URL, paste it into `api:` in `assets/app.js` (search for `const CONFIG`).

**Check it works:** open your `/exec` URL in a browser. You should see `{"ok":true,"service":"Arivu portal API",…}`.

## Updating courses and student tools

Edit program records and fee overrides in `assets/catalog.js`. The admissions tools and the static site use this same data. After changing the catalogue, metadata, or `scripts/shell.html`, run `node scripts/build.cjs` at the repository root. Commit the generated index, course pages and sitemap with your edits. Serve the site from the root of a local web server to preview it. For example, run `python3 -m http.server 8000` then visit http://localhost:8000/.

Add confirmed public sessions to `assets/public-data.js` with the fields documented in that file. Each matching session replaces its calendar estimate for the course, schedule and location. Update remaining seats manually. The public schedule does not query the private portal. Keep private information out of this file. Publish student stories only after obtaining consent and verifying outcomes. The homepage reads the photos, reviews and stories arrays and hides empty sections.

## 2. Upload the website to GitHub (Vercel redeploys by itself)

1. Open your repository on github.com, then click **Add file → Upload files**.
2. Drag in `index.html`, `courses/`, `assets/`, `scripts/`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `SETUP.md` and the `img` folder. **Don't upload `apps-script`**; it isn't needed on the website.
3. Click **Commit changes**. The site updates at https://www.arivu.online in about a minute.

## 3. First login and daily use

Go to **www.arivu.online → Log in** with the admin email and password from step 1, then change your password under **Profile**.

**Admin (full access)**
- **Faculty → Add faculty**: name, email, WhatsApp and a temporary password. Share the login with them on WhatsApp.
- **Batches → New batch**: program, faculty, class days, timings, start date, and the Zoom or Google Meet link with the meeting ID and passcode.
- **Students → Add student**: creates the login and enrols the student in a batch. Each student gets an ID like ARV-2026-0001.
- **Recordings & notes**: paste Google Drive links for class videos and study material.
- **Holidays & notices**: holidays for all batches or one batch, notices, cancelled or extra classes.
- **Leave requests**: approve or reject faculty leave. Approved leave shows students "No class" on those dates.
- **Progress & topics**: set progress, completion status and remarks.
- **Certificates → Issue certificate**: choose the student and program, then the grade and date. The student can download it straight away.
- **Remove** takes away someone's access immediately. **Restore** gives it back. History is never deleted.

**Faculty** (only their own batches; faculty names appear only inside the portal, not on the public website): mark attendance, record topics covered, update student progress, see the syllabus, post batch notices, and apply for leave.

**Students**: dashboard with next class and a Join button, timings and meeting link, attendance calendar, recordings, notes, topics covered and progress, notices and holidays, and certificate download (PDF or image).

**Anyone**: can check a certificate number at **www.arivu.online/#verify**. The number is printed on every certificate.

Only admins can create or remove accounts, and there is no public sign-up. To make a second admin, create them as faculty, then change their `role` cell in the **Users** tab of the Sheet from `faculty` to `admin`.

## 4. Class recordings from Google Drive

1. Upload the class video to Google Drive. A shared folder per batch keeps things tidy.
2. Right-click the video, then **Share**:
   - General access: **Anyone with the link → Viewer**
   - Click the gear icon (⚙) and **untick "Viewers and commenters can see the option to download, print and copy"**.
3. Copy the link and paste it in **Admin → Recordings & notes → Add recording**.

Students watch it inside the portal with their name moving across the video. The Drive "open in new window" button is blocked, and right-click is disabled on the player.

**Be aware:** with "Anyone with the link", a student who finds the link in the browser's developer tools could share it. The name watermark discourages screen recording, but nothing on the web can fully stop it. For stricter control, share the video only with your students' Gmail addresses (General access: Restricted). Students then need to be signed in to that Gmail in the same browser for the video to play.
If a Drive video ever refuses to play inside the portal, set `videoSandbox:false` in `const CONFIG` in `assets/app.js`.

YouTube **unlisted** links also work in the same field.

## 5. Website settings

Search for `const CONFIG` in `assets/app.js`:

```js
api:"https://script.google.com/macros/s/…/exec",   // your Apps Script URL (already set)
whatsapp:"918300094669",   // WhatsApp buttons use this number
phone:"+91 83000 94669", email:"arivuinstituteofaianalytics@gmail.com",
maps:"https://maps.app.goo.gl/sFYHtd7EHkZyHQGB7",
campuses:[["Villupuram branch","No. 855/306, Second Floor (Above Indian Bank, …), Villupuram – 605602","https://maps.app.goo.gl/…"],["Puducherry campus","Full address coming soon"]]
```

## 6. Good to know

- **Keep the Google Sheet private.** It holds every student's details and the password hashes. Never share it with "Anyone with the link". Passwords themselves are never stored, only salted, hashed versions.
- **Five wrong passwords** lock that email for 15 minutes. Forgotten password: Admin → Students or Faculty → Edit → set a new password.
- **Sessions** last 7 days on a device. Logging out ends the session.
- **Speed and limits:** each portal action takes about 1–3 seconds, because Google runs the script fresh each time. Free Google accounts allow about 30 portal actions at the same moment, which suits a few hundred active students. If you grow into the thousands, the same portal can move to a proper database later.
- **Backups:** File → Make a copy of the Sheet now and then, or use File → Version history.
- **Editing data directly:** you can fix a typo in the Sheet, but don't rename the column headers or the tabs.
- **Course content** (syllabus, durations, photos) is edited in `assets/catalog.js`. See the `COURSES` list.

## 7. Claims on the site

Keep evidence for "first institute in Pondicherry & Villupuram" and "globally recognised certificate" (launch dates, the certifying body), and get written approval from SRM Infotech to print "In collaboration with SRM Infotech, Pondicherry" on certificates. Advertising rules (ASCI) expect claims like these to be provable.

## 8. Admission bar, mascots and the careers section

- The **Next batch** bar (with Nila the owl and Kutti the elephant) picks the earliest upcoming batch by itself and counts down to 9:00 am on the start day. There's nothing to update.
- Each program page has a **Careers** tab with salary figures and a source link for each track. To change the figures, search `function demandFor` in `assets/app.js`.
- The **company wall** lists companies that hire for these roles in India. It is not a list of Arivu placement partners, and the site says so. To show your real placement partners instead, edit the names in `function companiesFor` and change the label text near `Get placed`. Only use company logos or names as "partners" if you have their permission.

## 9. "Now open" card and student benefits

The Villupuram branch opened on Monday 14 December 2026. The top bar and the home-page "Now open" card say so; the card hides itself after 31 January 2027. To change it, search `function openingHTML` in `assets/app.js`.

The **Student benefits** section (home page, and a short strip on every program page) lists: LMS student portal, free Arivu bag and study kit for the first 100 students, digital notes, and easy EMI options. Edit them in `const BENEFITS` in `assets/app.js`. When the 100 kits are given out, remove that line.

## 10. Your new domain: www.arivu.online

1. In Vercel, open your project, then **Settings → Domains**. Add `www.arivu.online` and `arivu.online`.
2. Vercel shows the DNS records to add. Add them exactly as shown in the DNS settings where you bought the domain. Usually that is an **A** record for `@` and a **CNAME** record for `www`.
3. Choose `www.arivu.online` as the main domain and let `arivu.online` redirect to it.
4. Wait for both to show **Valid Configuration** (minutes to a few hours). HTTPS is set up automatically.

The website, sitemap, Google search details and every certificate already use www.arivu.online. The old vercel.app address keeps working too.

## 11. Fees and course certificates

- Fees and offer prices are in `assets/catalog.js`. Search `fee:[`. The first number is the regular fee and the second is the offer price, for example `fee:[90000,35000]`. Programs without `fee` show "Call for fees".
- Advertising rules (ASCI) expect a struck-out "regular" fee to be a price you really charge. Keep a record of it.
- **Course certificates:** in **Admin → Certificates → Issue certificate**, choose the student, then **Certificate for**: either the full program or one module (for example "Python programming"). Each certificate gets its own number, and anyone can verify it. Issuing the full program certificate marks the student as completed.
- This needs the new `apps-script/Code.gs` (step 1). The Certificates tab gets a new `module` column by itself; you don't need to run setup again.

## 12. MSME (Udyam) registration

Your Udyam number (UDYAM-TN-31-0118710) is shown in the footer, on the Contact page, in brochures and on every certificate. Describe it as "MSME (Udyam) registered". It is a business registration, so don't call it a government approval or recognition of the courses.

## 13. Google Business Profile

See `GOOGLE_BUSINESS_PROFILE.txt` for the steps and text to paste. Once your profile is verified, copy its review link and paste it into `gbpReview:""` in `const CONFIG` in `assets/app.js`. A "Write a Google review" link then appears in the footer and on the Contact page.

## 10. December 2026 additions (v19)

- **Languages & IELTS** track now includes IELTS, PTE/TOEFL, CELPIP/PTE Core and Hindi, taught with partner **Maarifa Coaching Centre** (photos in `img/maarifa-*.jpg`). Language fees show "call for fee".
- New pages: `#colleges` (partnership options, programs, proposal PDFs in `docs/`, meeting form → Leads sheet), `#uae` (Careers in the UAE) and `#guides`.
- Static SEO guides live in `/guides/*.html` and are listed in `sitemap.xml`.
- Home: "AI skills + English" hero slide and band, Maarifa section, 1-minute course quiz, guides, Google review prompt.
- Course pages: EMI calculator (indicative split of the offer fee) and Maarifa badge on language courses.
- Free demo form: demo date + preferred time; after booking, WhatsApp opens with the details pre-filled.
- Tamil switch (தமிழ்) in the menu translates the main headings, buttons and course summaries; the choice is remembered.
- **To add opening-day photos or student reviews:** open `assets/public-data.js` and use `photos` and `reviews`, upload the photos to `img/` and fill in the arrays. Both sections stay hidden while empty.
- To show a direct "write a review" link, set `CONFIG.gbpReview` to your Google review link.

## 11. ISO 9001:2015 certification (28 Dec 2026)

- Certificate No. EU/QMS/02368, issued by EU Certification Limited. Registered 28-12-2026; surveillance audits by 27-12-2027 and 27-12-2028; recertification 27-12-2029.
- Settings live in `CONFIG.iso` at the top of `assets/app.js`. The certificate image is `img/iso-9001-certificate.jpg`.
- Shown on: top bar, home hero badge (opens the certificate), About page section, Contact card, footer, course certificate lists, brochures and every student certificate (line + ISO seal). Structured data: `hasCredential` in `scripts/institute.json`.
- When the certificate is renewed, update `CONFIG.iso`, replace the image and run `node scripts/build.cjs`.
