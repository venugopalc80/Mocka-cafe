# Mocka Café & Bistro - Clean First Version v3

This is the corrected rebuild of the first Mocka design.

## The error that was fixed
The previous build accidentally used a screenshot/concept board as the hero background. That caused the design text to appear behind the HTML text.

This version NEVER uses the screenshot as a website background.

Every image used by the website is a separate local crop containing photography only:
- hero.jpg
- about.jpg
- breakfast.jpg
- avocado.jpg
- panini.jpg
- pancakes.jpg

`concept-reference.png` is included only as a visual reference and is NOT loaded by the website.

## Run
Open `index.html` directly in a browser. No npm, build step, or external image dependency is required.

## Production notes
- Replace concept photography with Mocka's approved real photography.
- Connect booking to the client's actual reservation provider.
- Replace menu prices/content with the final approved menu.
