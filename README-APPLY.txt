CivicPulse page polish update

Apply this patch to the project root (the folder containing package.json).
Merge the included src folder and replace the matching files.

Updated:
- About page visual design
- Contact page visual design and working local demo form
- My Reports page visual design
- Report an Issue page visual design

No new dependencies are required.
Contact form submissions are saved in localStorage under civicpulseContactMessages.
This is a frontend-only demo. Messages are not emailed or sent to a real support team.

After merging:
1. Stop Vite with Ctrl+C.
2. Run: npm run dev
3. Hard refresh the browser with Ctrl+Shift+R.
4. Check /about, /contact, /my-reports and /report.
Do not push to GitHub until the pages have been checked locally.
