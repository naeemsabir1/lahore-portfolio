# Naeem Sabir’s front-end portfolio

A student portfolio for Web Technologies at UMT Lahore. Open index.html directly or run `python -m http.server 8000` in this folder and visit http://localhost:8000. There is no install or build step. Use a recent browser with JavaScript enabled.

[Open the portfolio](https://naeem-sabir-umt.netlify.app/) or go to a demo and its case study directly.

- [Chai Split](https://naeem-sabir-umt.netlify.app/#project-chai)
- [Pixel Pad](https://naeem-sabir-umt.netlify.app/#project-pixel)
- [Focus Grove](https://naeem-sabir-umt.netlify.app/#project-focus)

## Where to look

- index.html contains the main sections, links, contact form and shared project dialog.
- style.css controls layout, keyboard focus, breakpoints and motion. The header collapses at 940 px. The gallery changes from three to two columns at 940 px and one at 620 px.
- main.js handles navigation, filtering, dialog opening and closing, and the email draft. A valid form creates a mailto link. The visitor sends it in their email app. No field data goes to a server.
- projects.js contains the project list and the three demo functions. Add a record with its own static markup, illustration, test screenshot and initializer. Keep the line numbers for source links in sync when editing projects.js. Add any new category to the filter buttons. Only trusted project content belongs in the list. Add journal entries as details elements in index.html.
- assets holds the local type, illustrations and PDF. The Netlify _headers file sets response headers. 404.html uses root-relative URLs for unknown paths.
- design.md contains the original layout plan.

## Checks to repeat

Try the filters, an unmatched search, Escape and a keyboard-only menu. Split Rs 1,000 three ways. Draw with Space, undo, export and inspect the PNG. Run the ten-second timer and pause it. Submit invalid values and check that entered data survives. Preview a valid draft without sending. Test the PDF and an unknown path over HTTPS.

## Scope and assistance

These are educational demos. Reloading clears the page state. Closing a demo resets that project. The study timer uses elapsed browser time. Background updates can be delayed. The drawing uses a white background and a 60-stroke undo history.

Naeem supplied the student details, requested the interactive project format and specified the presentation needs. OpenAI Codex assisted with planning, writing, implementation, tests and documentation. OpenAI ImageGen produced the rooftop illustration and three-panel project artwork. This is an AI-assisted build. It does not establish unaided student authorship. The test images are browser captures from this implementation. Playwright drove Chrome and Firefox, and axe-core checked selected accessible interface rules. No portfolio template or runtime framework is used.

DM Sans and Pixelify Sans are self-hosted from Fontsource. See the two SIL Open Font License files under assets. The career section links to the MDN Curriculum. The roadmap links to the WAI Authoring Practices Guide, MDN, Playwright and GitHub Docs as study resources.
