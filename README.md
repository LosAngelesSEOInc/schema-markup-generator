# Free Schema Markup Generator (JSON-LD)

**Live tool:** https://losangelesseoinc.com/tools/schema-markup-generator/

A free schema markup generator from [Los Angeles SEO Inc](https://losangelesseoinc.com), an SEO agency in Los Angeles since 2013. Fill in a form, get valid JSON-LD with checks for required and recommended fields, then paste it into your page.

![Free Schema Markup Generator](banner.png)

![Screenshot of the generator](screenshot.png)

## Schema types

| Type | Use it for |
|---|---|
| **Local Business** | Businesses with a location or service area. 37 subtypes (Dentist, Attorney, Plumber, Restaurant…), address, geo, hours, areas served, profile links |
| **Organization** | Your company as a whole: logo, founding date, founder, social profiles |
| **FAQ Page** | Questions and answers on a page |
| **Article** | Blog posts, news and guides: headline, author, publisher, dates |
| **Breadcrumbs** | The page's place in your site |
| **Person** | Author, founder, doctor or attorney bio pages |

## What it checks

- Required fields for each type, and recommended fields that improve eligibility
- URLs that don't start with `https://`, and profile links that will be skipped
- Latitude and longitude that aren't numbers
- Breadcrumb levels without a URL, and headlines over 110 characters
- Empty fields are removed from the output, and `<` is escaped so the code is safe to paste

Links to the **Google Rich Results Test** and the **Schema.org Validator** are built in, and drafts are kept in your browser (`localStorage`) so you can come back later.

## Run it yourself

No build step and no dependencies. Download the repository and open `index.html`, or put these three files on any site:

```html
<link rel="stylesheet" href="schema-generator.css">
<div class="laseo-tool" id="laseo-tool-schema"><div class="lt-app"></div></div>
<script src="schema-generator.js"></script>
```

It runs entirely in the browser: no server calls, no cookies, no tracking.

## More free tools

SEO audit, website speed test, broken link checker, redirect checker, UTM builder and SEO ROI calculator: https://losangelesseoinc.com/tools/

## License

MIT, see [LICENSE](LICENSE).
