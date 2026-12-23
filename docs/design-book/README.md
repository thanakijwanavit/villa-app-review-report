# 82 voices: design book

**For** the managers of Villa Market, standing in the shop with a phone. In one minute: what hurts customers most. In five: which three repairs bring the most back.

**The one idea.** 82 people, one by one. Each review is one mark, a speech bubble with its stars cut out. The same 82 marks stay on the screen from the first scene to the last. They move and regroup, they are never replaced by a chart.

## Type
- **Archivo**, narrow and heavy, with Noto Sans Thai: our own words.
- **Pridi**, a Thai and Latin serif: only a customer's own words, always verbatim, cuts marked "…". A Thai translation of a quote is our work, so it stands in Archivo and Noto without quotation marks.
- Headlines have at most 8 words. No label in small capitals. Nothing under 13 px, reading text 16 px or more.

## Colour
| Role | Value | Where |
|---|---|---|
| Paper | `#fcfdfc` | the page |
| Ink | `#12211a`, soft `#4a5a51` | text, outlines |
| Villa green | `#027843` | 4 and 5 stars, repairs, the one main button |
| Pain | `#d2202a` | 1 and 2 stars, the count of a problem |
| Neutral | `#a6b0a9` | 3 stars |
| Outline | ink, no fill | Google Play, which shows no stars |

The greens and the red come from the public Villa stylesheet. Stars are cut into every mark, so nothing depends on colour alone. The red and green pair passed the check for colour blindness.

## Picture style
Problems are drawn with the people who have them: a loading ring that never ends (27), a padlock (18), a road home (8), a receipt (5), a full basket (3), a glass that finds nothing (3). Thin ink lines, one pale green fill, no stock photos, no icons as decoration. Everybody who is not in the picture waits on a shelf along the lower edge, always at the same place.

## Screens, and what each lets a visitor do
1. **82 people wrote**: touch any mark, read the real words, go on to the next voice.
2. **Stars, years, countries, the 386 we cannot read, six problems, still open**: the marks regroup, each stays touchable.
3. **Six problem scenes**: one real sentence, the count, the newest date, what to repair.
4. **If you repair only three things**: switch repairs on, the voices they answer cross over to the green side.
5. **The answers**: filter 82 drafts, see the warnings, copy one. Nothing is posted from here.
6. **All 82 as a list**, then how it was counted.

## Rules for changes
- No number is typed into a sentence when `assets/app.js` can count it from `assets/reviews.js`.
- `data/build_data.py <old index.html> <out.json>` reads the first report (in the history of this repository, commit 11c17ef) and the reading notes in `data/`. It stops if there are not exactly 82 rows. `assets/reviews.js` is its result as a module.
- Motion uses transform and opacity only. With reduced motion the marks jump, and nothing is lost.
- The appearance symbol keeps its own place in the bar.

## References
- [Retool, a grid of people](https://mobbin.com/sites/sections/bc8e0349-0ed4-4acd-a153-0c2d337b8393): many small equal marks as the first screen.
- [Jack & Jill](https://mobbin.com/sites/sections/9b71069b-cff8-4fd7-985e-bd9a280aab65): speech bubbles that carry real sentences.
- [Real Food](https://refero.design/styles/cd867d28-8c47-409b-931c-c2c4f5508675): heavy narrow type on paper white.
- [Good Glyphs](https://refero.design/styles/71f67f44-7f33-4a4f-a391-241c033e6265): one glyph repeated until it is the picture.
