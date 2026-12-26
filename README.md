<div align="center">

<a href="https://opekkhok.netlify.app/"><img src=".github/brand/opekkhok.svg" width="100%" alt="Opekkhok — my personal tutoring website"></a>

### [Check out the live site → https://opekkhok.netlify.app/](https://opekkhok.netlify.app/)

<a href="docs/index.html"><img src=".github/brand/html.svg" alt="HTML5"></a>
<a href="docs/css"><img src=".github/brand/css.svg" alt="CSS"></a>
<a href="docs/js"><img src=".github/brand/javascript.svg" alt="JavaScript"></a>
<a href="https://opekkhok.netlify.app/?lang=bn"><img src=".github/brand/locale.svg" alt="English and Bangla"></a>
<a href="https://opekkhok.netlify.app/"><img src=".github/brand/site.svg" alt="Live on Netlify"></a>
<a href="LICENSE"><img src=".github/brand/license.svg" alt="MIT license for the source code"></a>

**[বাংলায় দেখুন](https://opekkhok.netlify.app/?lang=bn)** &nbsp; · &nbsp; [Mobile preview](#mobile-preview) &nbsp; · &nbsp; [Implementation](#implementation) &nbsp; · &nbsp; [Source map](#source-map) &nbsp; · &nbsp; [Deployment](#deployment)

</div>

## Why I built Opekkhok

I built **Opekkhok (অপেক্ষক)** for my own tutoring practice. I wanted a single link I could send to a family asking about classes, and a much more precise link I could send to a student stuck on one line of a solution.

That second use case shaped the project. A link should open the exact page on a phone. Zooming should keep the tapped part of the diagram in view. Pressing Back should return to the search results in one step, even after reading several pages. I built the reader around those interactions.

[![Desktop view of Opekkhok with its responsive navigation and prism illustration](.github/preview/desktop.png)](https://opekkhok.netlify.app/)

## Mobile preview

<table>
<tr>
<td width="33%" align="center"><a href="https://opekkhok.netlify.app/?lang=bn"><img src=".github/preview/mobile-bangla.png" alt="Mobile homepage with the Bangla interface"></a></td>
<td width="33%" align="center"><a href="https://opekkhok.netlify.app/slides#read/momentum/1"><img src=".github/preview/mobile-reader.png" alt="The full-screen page reader with zoom and touch controls"></a></td>
<td width="33%" align="center"><a href="https://opekkhok.netlify.app/mentorship#signature"><img src=".github/preview/mobile-guidance.png" alt="A responsive layout with a context-aware WhatsApp action"></a></td>
</tr>
<tr><th>Language switch</th><th>Touch controls</th><th>Contact flow</th></tr>
</table>

## Implementation

### 🧭 A reader that respects the Back button

Opening a document creates one browser history entry. Swiping through it updates that entry with `history.replaceState()`. The URL changes with each page, so it stays shareable without adding a long trail of Back clicks. Opening a shared URL directly takes a different path. Closing the dialog returns the visitor to the library without sending them away from the site.

[Try a direct link](https://opekkhok.netlify.app/slides#read/optics/4) · [Reader and history code](docs/js/site.js)

### 🔎 Bilingual search and navigation

I keep English and Bangla titles on the same record. Search normalizes Unicode, punctuation and Bengali digits, then checks each search term against the same index. The language switch carries the current search and filters in the URL. Both local HTML filenames and Netlify’s shorter page addresses are supported in the source.

[Try a Bangla search](https://opekkhok.netlify.app/slides?lang=bn&q=%E0%A6%AD%E0%A6%B0%E0%A6%AC%E0%A7%87%E0%A6%97) · [Language handling](docs/js/language.js) · [Search index](docs/js/site.js)

<details>
<summary><strong>View the desktop search interface</strong></summary>

[![Desktop search interface with filters, previews and separate open-file actions](.github/preview/class-library.png)](https://opekkhok.netlify.app/slides)

</details>

### 📱 Responsive layout and rendering

| Design decision | Implementation |
|:--|:--|
| Keep the first view light | The reader requests individual WebP previews. It opens the original PDF only when the visitor chooses it. |
| Keep the point of interest visible | The zoom handler maps a tap to the displayed image, accounting for the empty space around it. Swipe navigation pauses while zoomed in. |
| Keep controls usable by keyboard | A native dialog handles focus. Arrow keys change pages, Escape closes the reader, and controls have translated labels. |
| Make components fit their available space | CSS Grid, container queries and fluid type adapt the layout. The Bengali font is bundled locally. |

[Shared styles](docs/css/style.css) · [Inner pages](docs/css/inside.css) · [Reader markup](docs/slides.html)

### 🎬 Motion with a purpose

I used SVG and the Web Animations API for a replayable collision. The two objects travel different distances in the same time, reach the same contact point and continue together. Each replay cancels the earlier animation. When a visitor prefers reduced motion, the diagram and explanation stay available.

[Play the demo](https://opekkhok.netlify.app/slides#momentum) · [Animation source](docs/js/collision.js)

### 💬 Enquiries and student feedback

The contact form builds a WhatsApp draft from the selected options. Choosing multiple subjects reveals checkboxes and requires at least two selections. The visitor can edit the message before sending it.

Reviews and success stories have separate prompts. Students choose whether to share their words and how to be credited. I add approved entries to a small data file, and the page renders them as plain text. The website has no public submission database.

[Contact form](https://opekkhok.netlify.app/#contact) · [Reviews and stories](https://opekkhok.netlify.app/stories#reviews) · [Mobile screenshot](.github/preview/mobile-feedback.png) · [Rendering code](docs/js/stories.js)

## Source map

```text
Opekkhok/
├── .github/
│   ├── brand/           SVG banner and badges
│   └── preview/         Screenshots of the running site
├── docs/                Netlify publish directory
│   ├── assets/          Typeface, illustrations and logos
│   ├── css/             Shared styles and responsive layouts
│   ├── data/            Content records and approved feedback
│   ├── js/              Navigation, search, reader and motion
│   ├── slides/          Documents and WebP page previews
│   ├── index.html       Landing page
│   ├── slides.html      Search and reader
│   ├── mentorship.html  Enquiry flow
│   └── stories.html     Student contributions and updates
├── netlify.toml         Deployment configuration
├── LICENSE
└── README.md
```

## Run locally

The published site uses HTML, CSS and plain JavaScript. Clone the repository and open `docs/index.html` directly, or serve it on localhost with Python 3.

```sh
git clone https://github.com/iamshahriarsifat/Opekkhok.git
cd Opekkhok
python -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Open [localhost:8080](http://127.0.0.1:8080/). No package installation or build step is required to run the site.

## Deployment

I keep the source on **GitHub** and host the site on **Netlify**. The first deployment was a manual upload through the Netlify CLI. I published just `docs/`, claimed the project in my Netlify account, enabled public access and checked the live address in a signed-out browser.

[**netlify.toml**](netlify.toml) sets the publish directory. The README images and repository files stay outside the web root.

```toml
[build]
  publish = "docs"
```

<details>
<summary><strong>How to deploy an update</strong></summary>

I preview changes on the existing Netlify project, then publish the same folder. A push to GitHub updates the source only. With the Netlify CLI installed, run these commands from the repository root.

```sh
netlify login
netlify link
netlify deploy --dir=docs --no-build
```

Select your existing project when linking. Open the preview and check both languages. Once the preview looks right, publish the same folder to production.

```sh
netlify deploy --dir=docs --no-build --prod
```

</details>

### Keeping Bangla active after deployment

A mobile browser test caught a language switch. Opening Student Reviews from the Bangla homepage brought up the English page. Locally the link was `stories.html#reviews`, while Netlify served `/stories#reviews`. My language switch only recognized the first form.

I [changed the link handling](https://github.com/iamshahriarsifat/Opekkhok/commit/cb0993d10b9b97fbe14e4523023cc0fcdd4c8e97) to recognize both URL formats and add the language to the query string without losing the section anchor. The same link now opens [the reviews section in Bangla](https://opekkhok.netlify.app/stories?lang=bn#reviews). To verify the fix, follow the links from the Bangla homepage to Reviews, Slides, Mentorship and back. Each page should stay in Bangla.

### Checks I run before publishing

- Switch languages on desktop and mobile, follow a navigation link and check that the selected language stays active.
- Filter the library, open a result, move through the reader and return to the original search.
- Test tap-to-zoom, keyboard controls and reduced motion.
- Check the WhatsApp draft in both languages without sending a message.

## License

The original website code is available under the [MIT License](LICENSE). Teaching materials, student contributions, screenshots, brand artwork and institutional logos are outside that grant. The bundled Bengali typeface has its own [SIL Open Font License](docs/assets/FONT-LICENSE.txt).

---

<div align="center">

**Built by [Shahriar Sifat](https://github.com/iamshahriarsifat)** &nbsp; · &nbsp; [Visit Opekkhok ↗](https://opekkhok.netlify.app/)

</div>
