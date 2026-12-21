// Student reviews are managed separately in the local review editor.
const posts = {
  blog: []
};

for (const [id, entries] of Object.entries(posts)) {
  const section = document.getElementById(id);
  for (const item of entries) {
    const entry = local(item.en, item.bn);
    if (!entry?.title || !entry?.text) continue;
    const card = document.createElement("article");
    const title = document.createElement("h3");
    title.textContent = entry.title;
    const body = document.createElement("p");
    body.textContent = entry.text;
    card.append(title, body);
    section.append(card);
    section.hidden = false;
  }
}

const reviewLink = document.querySelector("#send-review");
const reviewUrl = new URL(reviewLink.href);
reviewUrl.searchParams.set("text", local(
  "Hi Shahriar, I’d like to share a review.\nClass or topic: \nMy experience: \nSharing preference (keep private / publish anonymously / publish with my name): ",
  "আসসালামু আলাইকুম, আমি ক্লাসের অভিজ্ঞতা জানাতে চাই।\nক্লাস বা বিষয়: \nআমার অভিজ্ঞতা: \nমতামতটি কি ওয়েবসাইটে দেওয়া যাবে? (ব্যক্তিগত রাখুন / নাম ছাড়া দিন / নামসহ দিন): "
));
reviewLink.href = reviewUrl.href;

const storyLink = document.querySelector("#send-story");
const storyUrl = new URL(storyLink.href);
storyUrl.searchParams.set("text", local(
  "Hi Shahriar, I’d like to share my story.\nMy goal or challenge: \nWhat helped: \nMy progress: \nSharing preference (keep private / publish anonymously / publish with my name): ",
  "আসসালামু আলাইকুম, আমি আমার সাফল্যের গল্প জানাতে চাই।\nআমার লক্ষ্য বা সমস্যা: \nযা কাজে লেগেছে: \nআমার অগ্রগতি: \nগল্পটি কি ওয়েবসাইটে দেওয়া যাবে? (ব্যক্তিগত রাখুন / নাম ছাড়া দিন / নামসহ দিন): "
));
storyLink.href = storyUrl.href;

// Keep each student's wording in its original language, even when the UI changes.
for (const {kind, title, text, name, course} of studentReviews) {
  const isStory = kind === "story";
  const reviewList = document.querySelector(isStory ? "#story-list" : "#review-list");
  if (!text?.trim()) continue;
  const figure = document.createElement("figure");
  const quote = document.createElement("blockquote");
  quote.textContent = text;
  quote.lang = /[\u0980-\u09ff]/.test(text) ? "bn" : "en";
  quote.dir = "auto";
  const credit = document.createElement("figcaption");
  const author = document.createElement("strong");
  author.textContent = name || local("Anonymous student", "নাম প্রকাশে অনিচ্ছুক শিক্ষার্থী");
  credit.append(author);
  if (course) {
    const label = document.createElement("span");
    label.textContent = course;
    credit.append(label);
  }
  if (isStory && title) {
    const heading = document.createElement("h3");
    heading.textContent = title;
    figure.append(heading);
  }
  figure.append(quote, credit);
  reviewList.append(figure);
  reviewList.hidden = false;
}

const notebook = document.querySelector("#notebook");
const dateFormatter = new Intl.DateTimeFormat(local("en-GB", "bn-BD"), {
  dateStyle: "medium", timeZone: "UTC"
});
const datedLessons = lessons.filter(lesson => lesson.date).sort((a, b) => b.date.localeCompare(a.date));
for (const lesson of datedLessons.slice(0, 5)) {
  const link = document.createElement("a");
  link.href = "./slides.html" + (bangla ? "?lang=bn" : "") + "#read/" + lesson.id + "/1";
  const cover = document.createElement("img");
  cover.alt = "";
  cover.src = "./slides/previews/" + lesson.id + "-" + (lesson.cover || 1) + ".webp";
  const date = document.createElement("time");
  date.dateTime = lesson.date;
  date.textContent = dateFormatter.format(new Date(lesson.date)) + " · " + lesson.batch;
  const title = document.createElement("strong");
  title.textContent = local(lesson.title, lesson.bn || lesson.title);
  const arrow = document.querySelector(".journal-link .icon").cloneNode(true);
  link.append(cover, date, title, arrow);
  notebook.append(link);
}
