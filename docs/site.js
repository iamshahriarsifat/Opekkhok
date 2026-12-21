const menu = document.querySelector("#nav");
const menuButton = document.querySelector("#menu-btn");

function showMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? local("Close navigation", "মেনু বন্ধ করুন") : local("Open navigation", "মেনু খুলুন"));
  if (open) menu.querySelector("a").focus({ preventScroll: true });
}

menuButton.addEventListener("click", () => showMenu(!menu.classList.contains("open")));
document.addEventListener("click", (event) => {
  if (menu.classList.contains("open") && !menuButton.contains(event.target)) showMenu(false);
});
document.addEventListener("focusin", event => {
  if (menu.classList.contains("open") && !menu.contains(event.target) && !menuButton.contains(event.target)) showMenu(false);
});
matchMedia("(max-width: 1260px)").addEventListener("change", () => showMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    showMenu(false);
    menuButton.focus();
  }
});

const links = Array.from(menu.querySelectorAll('a[href^="#"], a[data-section]'));
const sections = links.map(link => document.getElementById(link.dataset.section || link.hash.slice(1)));
let selectedSection;

function markCurrentSection() {
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= 135) active = i;
  });
  if (selectedSection === active) return;
  selectedSection = active;
  links.forEach((link, index) => {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

// On long pages a manually scrolled section can differ from the last anchor.
toggle.addEventListener("click", () => {
  if (document.querySelector(".library")) return;
  const blocks = document.querySelectorAll("main > section[id], main > aside[id]");
  let visible;
  for (const section of blocks) {
    if (!section.hidden && section.getBoundingClientRect().top <= innerHeight * .35) visible = section;
  }
  if (!visible) return;
  const target = visible.querySelector("article:target");
  toggle.hash = target && target.getBoundingClientRect().bottom > 100 ? target.id : visible.id;
});

if (links.length) {
  window.addEventListener("scroll", markCurrentSection, { passive: true });
  window.addEventListener("resize", markCurrentSection);
  markCurrentSection();
}

const form = document.querySelector(".inquiry");
const directLink = document.querySelector(".top-contact");
const welcome = local(
  `Hi Shahriar, I'd like to ask about ${form?.dataset.topic || "the class notes"}.`,
  form ? (form.dataset.topic === "tuition"
    ? "আসসালামু আলাইকুম, আমি টিউশন সম্পর্কে জানতে চাই।"
    : "আসসালামু আলাইকুম, আমি একটি মেন্টরশিপ সেশন নিয়ে কথা বলতে চাই।")
    : "আসসালামু আলাইকুম, ক্লাসের নোট নিয়ে আমার একটি প্রশ্ন আছে।"
);
const contactUrl = new URL(form?.action || directLink.href);
contactUrl.searchParams.set("text", welcome);
directLink.href = contactUrl.href;

const signatureLink = document.querySelector(".signature-action a");
if (signatureLink) {
  const signatureUrl = new URL(signatureLink.href);
  signatureUrl.searchParams.set("text", local(
    "Hi Shahriar, I’m interested in Signature Mentorship. Can we discuss a personal study plan, schedule and fee?",
    "আসসালামু আলাইকুম, আমি সিগনেচার মেন্টরশিপ নিতে আগ্রহী। পড়ার পরিকল্পনা, সময়সূচি ও ফি নিয়ে কথা বলতে চাই।"
  ));
  signatureLink.href = signatureUrl.href;
}
if (form) {
  document.querySelector(".direct").href = contactUrl.href;
  const choices = form.querySelector(".subject-options");
  if (choices) {
    const subject = form.querySelector("[name=focus]");
    const updateSubjects = () => {
      const multiple = subject.value === "Multiple subjects";
      choices.hidden = choices.disabled = !multiple;
      const tooFew = choices.querySelectorAll(":checked").length < 2;
      choices.querySelector("input").setCustomValidity(multiple && tooFew ? (bangla ? "অন্তত দুটি বিষয় বাছুন।" : "Select at least two subjects.") : "");
    };
    form.addEventListener("change", updateSubjects);
    window.addEventListener("pageshow", updateSubjects);
    updateSubjects();
  }
  for (const link of document.querySelectorAll("[data-focus]")) {
    link.addEventListener("click", () => {
      form.elements.focus.value = link.dataset.focus;
    });
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const fields = new FormData(form);
    const answer = name => {
      const field = form.querySelector(`select[name="${name}"]`);
      return field ? field.selectedOptions[0].textContent :
        Array.from(form.querySelectorAll(`input[name="${name}"]:checked:not(:disabled)`),
          input => input.labels[0].textContent.trim()).join(", ");
    };
    const subject = answer("subjects") || answer("focus");
    const message = [
      welcome,
      `${local("Study level", "শিক্ষার স্তর")}: ${answer("level")}`,
      `${choices ? local("Subjects", "বিষয়") : local("Session focus", "সেশনের বিষয়")}: ${subject}`,
      choices && `${local("Class format", "ক্লাসের ধরন")}: ${answer("mode")}`,
      choices && `${local("Curriculum", "ভার্সন")}: ${answer("version")}`,
      fields.get("message").trim()
    ].filter(Boolean).join("\n");
    const target = new URL(form.action);
    target.searchParams.set("text", message);
    window.open(target.href, "_blank", "noopener,noreferrer");
  });
}

const viewer = document.querySelector("#viewer");
if (viewer) setupLibrary();

function setupLibrary() {
  const lessonTitle = lesson => local(lesson.title, lesson.bn || lesson.title);
  const enDate = new Intl.DateTimeFormat("en-GB", {dateStyle: "medium", timeZone: "UTC"});
  const bnDate = new Intl.DateTimeFormat("bn-BD", {dateStyle: "medium", timeZone: "UTC"});
  const dateLabel = lesson => local(enDate, bnDate).format(new Date(lesson.date));
  function lectureBn(lesson) {
    if (lesson.detail === "Practice") return "অনুশীলনী";
    if (lesson.detail.startsWith("Lecture ")) return lesson.detail.replace("Lecture", "লেকচার");
    return lesson.date ? bnDate.format(new Date(lesson.date)) : lesson.detail;
  }
  const subtitle = lesson => `${lesson.batch} · ${local(lesson.detail, displayNumber(lectureBn(lesson)))}`;
  const batches = new Set(lessons.map(lesson => lesson.batch));
  const pages = lessons.reduce((sum, lesson) => sum + lesson.pages, 0);
  const previous = viewer.querySelector(".previous");
  const next = viewer.querySelector(".next");
  const picker = viewer.querySelector("select");
  const frame = viewer.querySelector(".page-frame");
  const zoom = frame.querySelector(".zoom");
  const image = zoom.querySelector("img");
  const template = document.querySelector("#slide-template");
  const grid = document.querySelector("#slide-grid");
  let current;
  let page;

  function pagePath(lesson, number) {
    return `./slides/previews/${lesson.id}-${number}.webp`;
  }

  // Keep a single history entry for the whole reading session.
  const readerHash = () => `#read/${current.id}/${page}`;
  let returning = false;
  function syncReader() {
    returning = false;
    const match = /^#read\/([a-z0-9-]+)\/(\d+)$/.exec(location.hash);
    const lesson = match && lessons.find(item => item.id === match[1]);
    const number = match && Number(match[2]);
    if (lesson && number >= 1 && number <= lesson.pages) {
      openReader(lesson, number, true);
    } else if (viewer.open) {
      viewer.close();
    }
  }

  function setZoom(enabled, event) {
    // Keep the point a reader tapped in view, even on a letterboxed page.
    const rect = image.getBoundingClientRect();
    const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
    const relative = (pos, start, size, natural) => .5 + (pos - start - size / 2) / (natural * scale);
    zoom.setAttribute("aria-pressed", String(enabled));
    zoom.setAttribute("aria-label", enabled ? local("Zoom out", "ছোট করুন") : local("Zoom in", "বড় করুন"));
    if (enabled && event?.detail && image.naturalWidth) {
      const x = relative(event.clientX, rect.left, rect.width, image.naturalWidth);
      const y = relative(event.clientY, rect.top, rect.height, image.naturalHeight);
      frame.scrollTo(x * image.clientWidth - frame.clientWidth / 2, y * image.clientHeight - frame.clientHeight / 2);
    } else {
      frame.scrollTo(0, 0);
    }
  }

  function displayPage(number) {
    if (!Number.isInteger(number) || number < 1 || number > current.pages) return;
    page = number;
    image.alt = `${lessonTitle(current)}, ${local("page", "পৃষ্ঠা")} ${displayNumber(number)}`;
    image.src = pagePath(current, number);
    picker.value = String(number);
    picker.setAttribute("aria-label", local(`Go to page, currently ${number} of ${current.pages}`,
      `পৃষ্ঠা বাছুন, ${displayNumber(current.pages)}টির মধ্যে ${displayNumber(number)} নম্বর পৃষ্ঠা`));
    viewer.querySelector(".pagination span").textContent = `/ ${displayNumber(current.pages)}`;
    frame.scrollTo(0, 0);
    if ((number === 1 && document.activeElement === previous) ||
        (number === current.pages && document.activeElement === next)) picker.focus();
    previous.disabled = number === 1;
    next.disabled = number === current.pages;
    if (viewer.open && location.hash.startsWith("#read/") && location.hash !== readerHash()) {
      history.replaceState(history.state, "", readerHash());
    }
  }

  function openReader(lesson, number = 1, fromLink = false) {
    current = lesson;
    viewer.querySelector(".batch").textContent = subtitle(lesson);
    viewer.querySelector("h3").textContent = lessonTitle(lesson);
    viewer.querySelector("a").href = `./slides/${lesson.id}.pdf`;
    picker.replaceChildren(...Array.from({length:lesson.pages}, (_, i) => new Option(displayNumber(i + 1), i + 1)));
    setZoom(false);
    displayPage(number);
    if (!viewer.open) viewer.showModal();
    if (!fromLink) history.pushState({reading: true}, "", readerHash());
  }

  window.addEventListener("hashchange", syncReader);
  function dismissReader() {
    if (returning || !viewer.open) return;
    // Only an explicit dismissal should go back. Browser navigation closes
    // the dialog itself in syncReader and must never consume a second entry.
    if (history.state?.reading) {
      returning = true;
      history.back();
      return;
    }
    viewer.close();
    history.replaceState(null, "", "#slides");
    updateLanguageLink();
    document.querySelector("#slides").scrollIntoView();
  }
  viewer.addEventListener("cancel", event => {
    event.preventDefault();
    dismissReader();
  });

  previous.addEventListener("click", () => displayPage(page - 1));
  next.addEventListener("click", () => displayPage(page + 1));
  picker.addEventListener("change", () => displayPage(Number(picker.value)));
  zoom.addEventListener("click", event => setZoom(zoom.getAttribute("aria-pressed") === "false", event));
  let touchStart;
  frame.addEventListener("touchstart", event => {
    touchStart = event.touches.length === 1 && zoom.getAttribute("aria-pressed") === "false" ? event.touches[0] : null;
  }, {passive: true});
  frame.addEventListener("touchend", event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) displayPage(page + (dx < 0 ? 1 : -1));
  }, {passive: true});
  viewer.querySelector(".close").addEventListener("click", dismissReader);
  viewer.addEventListener("keydown", event => {
    if (event.target === picker || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    displayPage(page + (event.key === "ArrowLeft" ? -1 : 1));
  });
  viewer.addEventListener("click", event => {
    if (event.target === viewer) dismissReader();
  });

  function createCard(lesson) {
    const card = template.content.firstElementChild.cloneNode(true);
    const preview = card.querySelector("button");
    preview.setAttribute("aria-label", local(`Read ${lesson.title}, ${lesson.batch}`, `${lessonTitle(lesson)} পড়ুন, ${lesson.batch}`));
    preview.addEventListener("click", () => openReader(lesson));
    card.querySelector("img").src = pagePath(lesson, lesson.cover || 1);
    card.querySelector(".batch").textContent = subtitle(lesson);
    card.querySelector("h3").textContent = lessonTitle(lesson);
    card.querySelector(".slide-meta span").textContent = `${displayNumber(lesson.pages)} ${local("pages", "পৃষ্ঠা")} · ${displayNumber(lesson.size)}`;
    const pdf = card.querySelector("a");
    pdf.href = `./slides/${lesson.id}.pdf`;
    pdf.setAttribute("aria-label", local(`Open ${lesson.title} PDF in a new tab`, `${lessonTitle(lesson)} পিডিএফ নতুন ট্যাবে খুলুন`));
    return card;
  }

  const filters = document.querySelector("#filters");
  if (!filters) {
    document.querySelector("#slide-summary").textContent = local(
      `Browse ${lessons.length} complete PDFs from ${batches.size} online batches. Read all ${pages} pages here or open the PDFs.`,
      `${displayNumber(batches.size)}টি অনলাইন ব্যাচের ${displayNumber(lessons.length)}টি নোট। এখানেই ${displayNumber(pages)}টি পৃষ্ঠা পড়ুন অথবা পিডিএফ খুলুন।`
    );
    grid.replaceChildren(...lessons.slice(0, 3).map(createCard));
    const recent = lessons.filter(item => item.date)
      .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
    for (const lesson of recent) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-haspopup", "dialog");
      const meta = document.createElement("span");
      meta.textContent = dateLabel(lesson) + " · " + lesson.batch;
      button.append(meta, lessonTitle(lesson));
      button.addEventListener("click", () => openReader(lesson));
      document.querySelector("#recent-notes").append(button);
    }
    syncReader();
    return;
  }

  // Keep the demo, its open solution and any library filters in place when the reader closes.
  for (const button of document.querySelectorAll("button[data-lesson]")) {
    const lesson = lessons.find(item => item.id === button.dataset.lesson);
    if (lesson) button.addEventListener("click", () => openReader(lesson));
    else button.hidden = true;
  }

  const status = document.querySelector("#library-status");
  const search = document.querySelector(".search input");
  const reset = document.querySelector(".clear");
  const pager = document.querySelector(".pager");
  document.querySelector("#archive-summary").textContent = local(
    `${lessons.length} documents from ${batches.size} online batches. Read all ${pages} pages here or open the PDFs.`,
    `${displayNumber(batches.size)}টি ব্যাচের ${displayNumber(lessons.length)}টি নোট। সব ${displayNumber(pages)}টি পৃষ্ঠা পড়ুন বা পিডিএফ খুলুন।`
  );
  const all = local("All Batches", "সব ব্যাচ");
  const perPage = 6;
  const params = new URLSearchParams(location.search);
  let selected = batches.has(params.get("batch")) ? params.get("batch") : all;
  search.value = (params.get("q") || "").slice(0, search.maxLength);
  let pageIndex = 0;
  const normalise = value => latinDigits(value.normalize("NFC").toLowerCase())
    .replace(/[’'\u200b-\u200d]/g, "").replace(/(?:lecture|লেকচার)\s*0*(\d+)/g, "lecture$1")
    .replace(/\s+/g, " ").trim();
  const searchIndex = new Map(lessons.map(lesson => {
    const terms = [lesson.title, lesson.bn, lesson.batch, lesson.detail, lectureBn(lesson)];
    if (lesson.date) {
      const date = new Date(lesson.date);
      const [year, month, day] = lesson.date.split("-");
      terms.push(lesson.date, enDate.format(date), bnDate.format(date), `${day}/${month}/${year}`);
    }
    return [lesson, normalise(terms.join(" "))];
  }));

  // The URL carries only library filters. No inquiry data is saved.
  function rememberFilters() {
    const url = new URL(location.href);
    const values = { batch: selected === all ? "" : selected, q: search.value.trim(), page: pageIndex ? pageIndex + 1 : "" };
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    updateLanguageLink(url);
    if (url.href !== location.href) {
      try { history.replaceState(history.state, "", url); }
      catch { /* Some local file viewers restrict history changes. */ }
    }
  }

  function render(index = 0) {
    const words = normalise(search.value).split(" ");
    const matches = lessons.filter(lesson => {
      if (selected !== all && lesson.batch !== selected) return false;
      const text = searchIndex.get(lesson);
      return words.every(word => text.includes(word));
    });
    if (selected !== all) {
      matches.sort((a, b) => {
        if (a.date && b.date) return a.date.localeCompare(b.date);
        if (a.date || b.date) return a.date ? -1 : 1;
        return a.detail.localeCompare(b.detail, "en", { numeric: true });
      });
    }
    for (const button of filters.children) {
      button.setAttribute("aria-pressed", String(button.textContent === selected));
    }
    const count = Math.ceil(matches.length / perPage);
    pageIndex = Number.isInteger(index) ? Math.max(0, Math.min(index, count - 1)) : 0;
    const start = pageIndex * perPage;
    const shown = matches.slice(start, start + perPage);
    grid.replaceChildren(...shown.map(createCard));
    status.textContent = matches.length
      ? `Showing ${start + 1}–${start + shown.length} of ${matches.length} document${matches.length === 1 ? "" : "s"}`
      : "No matching documents. Try another topic or batch.";
    if (bangla) status.textContent = matches.length
      ? `মোট ${displayNumber(matches.length)}টির মধ্যে ${displayNumber(start + 1)}–${displayNumber(start + shown.length)} দেখছেন`
      : "কোনো নোট মেলেনি। অন্য বিষয় বা ব্যাচ বাছুন।";
    reset.hidden = !search.value && selected === all;
    pager.hidden = count < 2;
    pager.querySelector(".previous").disabled = pageIndex === 0;
    pager.querySelector(".next").disabled = pageIndex + 1 >= count;
    pager.querySelector("span").textContent = local(`Page ${pageIndex + 1} of ${count}`,
      `পৃষ্ঠা ${displayNumber(pageIndex + 1)} / ${displayNumber(count)}`);
    rememberFilters();
  }

  function changePage(delta) {
    render(pageIndex + delta);
    grid.querySelector("button").focus({preventScroll:true});
    document.querySelector(".tools").scrollIntoView();
  }
  pager.querySelector(".previous").addEventListener("click", () => changePage(-1));
  pager.querySelector(".next").addEventListener("click", () => changePage(1));
  for (const batch of [all, ...batches]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = batch;
    button.addEventListener("click", () => {
      selected = batch;
      render();
    });
    filters.append(button);
  }
  search.addEventListener("input", () => render());
  reset.addEventListener("click", () => {
    search.value = "";
    selected = all;
    render();
    search.focus();
  });
  render(Number(params.get("page")) - 1);
  syncReader();
}
