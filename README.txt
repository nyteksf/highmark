HIGHMARK UPDATES: everything changed since highmark_1.zip (Dec 17)

HOW TO APPLY
Unzip into your project's root folder (the one containing src/ and public/),
and let it overwrite. Every file here is complete; nothing needs merging.
Then restart the dev server (Ctrl+C, npm run dev) and hard-refresh.

NEW FILES
src/components/InquiryDialog.jsx   shared inquiry form (footer + Industries page)
src/styles/responsive.css          all tablet/phone fixes, hero type, gem follow
public/images/facilities-technician.jpg  sleeve mark removed, 2x resolution
public/images/industry-it-v2.jpg         monitor gibberish removed
public/images/it-interchange.webp        homepage IT card
public/images/officebuilding.webp        homepage HVAC card

CHANGED FILES
src/App.jsx                  imports responsive.css last; /solutions -> /industries
src/pages/Home.jsx           hero gem follows scroll on phones/tablets
src/pages/Industries.jsx     refined stat lines, compact inquiry CTA
src/components/SubHero.jsx   round 2 copy
src/components/Capabilities.jsx  card 06 Marketing & Pipeline
src/components/About.jsx     new paragraph + "Explore your industry with us"
src/components/Team.jsx      phones removed, Israell wording, IT/HVAC links
src/components/Facilities.jsx    new image
src/components/Process.jsx   Benefits cards 1, 3, 4, 5, 6
src/components/Services.jsx  IT and HVAC cards
src/components/Navbar.jsx    "Benefits" label, Solutions removed, Inquiries stays on page
src/components/Footer.jsx    uses InquiryDialog; Solutions link removed
src/data/industries.js       IT image path
src/styles/footer-inquiry.css    inquiry note + error link styles
src/styles/industries.css    phone image hidden, CTA layout
src/styles/team.css          bio link underline
src/components/IndustryIntelligence.jsx  round 11 IT page copy fixes
src/components/CompetitionEditorial.jsx  per-page figures; IT unchanged, HVAC gets its own
src/components/RecentAwards.jsx          verified USAspending links, full selection criteria
src/styles/recent-awards.css             award record link style
src/components/HvacIntelligence.jsx      round 12 HVAC page fixes; SDVOSB figures from data
src/data/itMarket.js                     documented set-aside firm figures
src/data/hvacIntelligence.js             documented set-aside and SDVOSB figures

SAFE TO DELETE AFTERWARD (no longer used)
public/images/af79a474ef50.jpg   (old Facilities image)
public/images/officebuilding.jpg
public/images/industry-it.jpg
KEEP: public/images/solutions-interchange.png and src/pages/Solutions.jsx
(for the Solutions page later)

SEO ROUND (root-level files are included in this zip too)
index.html            structured data (who Highmark is) for search engines
vercel.json           only real pages load the app; everything else gets a true 404
vite.config.js        build now also writes dist/404.html
public/robots.txt     tells search engines where the sitemap is
public/sitemap.xml    the four pages
public/og-image.jpg   link preview image (1200x630)
index.html / vite.config.js / vercel.json also carry the link-preview tags
and the per-page preview copies
src/components/Hero.jsx   decorative arrow alt text blanked
When the site moves to its own domain, replace highmark-beta.vercel.app in
index.html, public/robots.txt and public/sitemap.xml.

SOLUTIONS PAGE
src/pages/Solutions.jsx        the page; all copy is in one block at the top
src/styles/solutions.css       its layout
src/components/InquiryDialog.jsx  can open with an experience option preselected
src/components/Navbar.jsx      "Solutions" replaces "Benefits" in the desktop nav
src/components/Footer.jsx      Solutions link back in
src/components/Capabilities.jsx + src/styles/capabilities.css  "Find your starting point" link
src/pages/Industries.jsx + src/styles/industries.css  "Or find your starting point" link
