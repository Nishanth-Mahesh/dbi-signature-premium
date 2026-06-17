DBI — DESIGN BUILD INC.
Premium portfolio website — vanilla HTML / CSS / JS
======================================================

WHAT THIS IS
------------
A complete, framework-free website for DBI (Design Build Inc.), a
luxury interior design + architecture + design-build studio.
Built with plain HTML, CSS, and vanilla JavaScript only — no React,
no Next.js, no Tailwind, no TypeScript, no backend, no build step.
Open it and it works.


HOW TO RUN IT
-------------
Option A — just open it
  Double-click index.html. It will open in your default browser and
  work fully (the only requirement is an internet connection, since
  fonts and photography load from Google Fonts and Pexels' CDN).

Option B — VS Code Live Server (recommended while editing)
  1. Open this folder in VS Code.
  2. Install the "Live Server" extension if you don't have it.
  3. Right-click index.html → "Open with Live Server".

Option C — any static server
  python3 -m http.server 8000     (then visit localhost:8000)


FILE STRUCTURE
--------------
index.html        All page markup and content (single page site)
style.css         The entire design system: colors, type, layout,
                   animation, and responsive rules
script.js         Header behavior, mobile menu, scroll reveal
                   animations, testimonial slider, contact form
assets/
  logo.svg        Standalone vector wordmark (for reuse outside the
                   site — social profiles, print, signage)
  favicon.svg     Browser tab icon
images/
  IMAGE-CREDITS.txt  Source list for every photo + how to self-host
README.txt        This file


THINGS YOU SHOULD REPLACE BEFORE GOING LIVE
--------------------------------------------
1. WhatsApp number
   Search index.html for "15550100000" (3 occurrences) and replace
   with your real number in international format, no symbols, e.g.
   "447911123456" for a UK number.

2. Email address
   Search for "studio@dbidesign.com" and replace with your real
   inbox (2 occurrences).

3. Studio address
   In the Contact section, replace "24 Design Quarter / International
   Studio — by appointment" with your real address.

4. Social links
   In the footer, the Instagram / LinkedIn / Pinterest links point to
   "#". Replace with your real profile URLs.

5. Contact form backend
   This is a static template with no backend, as requested. The form
   currently shows a friendly "message received" confirmation on
   submit, but does not send the data anywhere yet. To actually
   receive submissions, wire it to one of:
     - A form service like Formspree or Getform (no code, add their
       endpoint as the form's "action")
     - Netlify Forms (if you deploy on Netlify, add a "data-netlify"
       attribute — see Netlify's docs)
     - Your own backend endpoint (POST the form fields with fetch())

6. Project images / names
   The six "Featured Projects" use real free stock photography with
   placeholder project names (e.g. "Whispering Pines Residence").
   Swap in your own project photography and real project names when
   ready — see images/IMAGE-CREDITS.txt for how to self-host images.


DESIGN SYSTEM REFERENCE
-------------------------
Colors (defined as CSS variables at the top of style.css):
  --bg        #FBFAF7   Main background (warm off-white)
  --white     #FFFFFF   Pure white panels
  --black     #111111   Footer / dark text
  --navy      #183A66   CTA section, headings accents
  --stone     #DED6CC   Hairlines, dividers, card borders
  --champagne #D6B17C   Primary accent / buttons
  --bronze    #B78A5A   Hover state for the champagne accent
  --accent    #3A6DCE   Reserved accent blue (available, unused by
                          default — add where you'd like a cool pop)
  --text      #181818   Body copy
  --muted     #757575   Secondary / caption text

Type:
  Headings        Cormorant Garamond (serif, editorial)
  Body            Inter
  Numbers/labels  Montserrat (stats, eyebrows, nav, buttons)
All three load from Google Fonts in the <head> — no local font files
needed.

The signature motif used throughout is a thin gold "reveal line" that
draws itself in as each section enters the viewport (see the
.reveal-line / [data-reveal] rules in style.css and the
IntersectionObserver in script.js) — this powers the "Luxury Reveal"
animation requested in the brief, and ties the header underline,
section transitions, and the process timeline together visually.


BROWSER + DEVICE SUPPORT
--------------------------
Tested against modern evergreen browsers (Chrome, Safari, Firefox,
Edge). Layout is fluid from 320px phones up through 1920px+ desktop
displays, with explicit breakpoints at 430 / 600 / 768 / 900 / 1024 /
1440 / 1920px. Respects prefers-reduced-motion and includes visible
keyboard focus states throughout.


CREDITS
-------
Photography: Pexels (free license) — full list with photographer
credit in images/IMAGE-CREDITS.txt
Fonts: Google Fonts — Cormorant Garamond, Inter, Montserrat
