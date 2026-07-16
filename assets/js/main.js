import { siteData } from "./data.js";

export function isSafeExternalUrl(value) {
  if (typeof value !== "string" || value.length === 0) return false;

  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function visibleSections(data) {
  return {
    news: Array.isArray(data.news) && data.news.length > 0,
    experience: Array.isArray(data.experience) && data.experience.length > 0,
    education: Array.isArray(data.education) && data.education.length > 0,
  };
}

export function formatMonthYear(value) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return value;
  const date = new Date(`${value}-01T00:00:00Z`);
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function externalLink(doc, label, url, className = "text-link") {
  if (!isSafeExternalUrl(url)) return null;

  const link = doc.createElement("a");
  link.className = className;
  link.href = url;
  link.target = "_blank";
  link.rel = "noreferrer noopener";
  link.textContent = `${label} ↗`;
  return link;
}

function setText(doc, id, text) {
  const element = doc.getElementById(id);
  if (element) element.textContent = text;
}

function renderCollection(doc, containerId, items, buildItem) {
  const container = doc.getElementById(containerId);
  if (!container) return;
  container.replaceChildren(...items.map((item) => buildItem(doc, item)));
}

function renderPublication(doc, publication) {
  const article = doc.createElement("article");
  article.className = "publication";

  const image = doc.createElement("img");
  image.className = "publication-image";
  image.src = publication.image || "assets/images/paper-fallback.svg";
  image.alt = publication.imageAlt || "Abstract research illustration";
  image.loading = "lazy";
  image.addEventListener(
    "error",
    () => {
      image.src = "assets/images/paper-fallback.svg";
    },
    { once: true },
  );

  const copy = doc.createElement("div");
  const meta = doc.createElement("p");
  meta.className = "publication-meta";
  meta.textContent = `${publication.venue} / ${publication.year}`;

  const title = doc.createElement("h3");
  title.textContent = publication.title;

  const authors = doc.createElement("p");
  authors.className = "publication-authors";
  publication.authors.forEach((author, index) => {
    const authorElement = doc.createElement(
      author === siteData.profile.name ? "strong" : "span",
    );
    authorElement.textContent = author;
    authors.append(
      authorElement,
      doc.createTextNode(index < publication.authors.length - 1 ? ", " : ""),
    );
  });

  const summary = doc.createElement("p");
  summary.className = "publication-summary";
  summary.textContent = publication.summary;

  const resources = doc.createElement("div");
  resources.className = "resource-links";
  for (const [key, url] of Object.entries(publication.resources || {})) {
    const label = key[0].toUpperCase() + key.slice(1);
    const link = externalLink(doc, label, url);
    if (link) resources.append(link);
  }

  copy.append(meta, title, authors, summary, resources);
  article.append(image, copy);
  return article;
}

function renderTimelineItem(doc, item, titleKey, metaKeys) {
  const row = doc.createElement("article");
  row.className = "timeline-item";
  const rail = doc.createElement("div");
  rail.className = "timeline-rail";
  const dot = doc.createElement("span");
  dot.className = "timeline-dot";
  dot.setAttribute("aria-hidden", "true");
  const line = doc.createElement("span");
  line.className = "timeline-line";
  line.setAttribute("aria-hidden", "true");
  const body = doc.createElement("div");
  body.className = "timeline-body";
  const title = doc.createElement("h3");
  title.textContent = item[titleKey];
  const meta = doc.createElement("p");
  meta.textContent = metaKeys
    .map((key) => item[key])
    .filter(Boolean)
    .join(" · ");
  rail.append(dot, line);
  body.append(title, meta);
  if (item.description) {
    const description = doc.createElement("p");
    description.textContent = item.description;
    body.append(description);
  }
  row.append(rail, body);
  return row;
}

export function renderSite(doc, data) {
  setText(doc, "profile-name", data.profile.name);
  setText(doc, "profile-native-name", data.profile.nativeName);
  setText(doc, "profile-statement", data.profile.statement);
  setText(
    doc,
    "profile-meta",
    `M.S. @ ${data.profile.affiliationShort} · Video-LLMs`,
  );
  setText(doc, "profile-bio", data.profile.bio);
  setText(doc, "copyright-year", new Date().getFullYear());

  const interests = doc.getElementById("profile-interests");
  if (interests) {
    const interestElements = data.profile.interests.map((interest) => {
      const span = doc.createElement("span");
      span.textContent = interest;
      return span;
    });
    interests.replaceChildren(...interestElements);
  }

  for (const id of ["profile-links", "footer-links"]) {
    const container = doc.getElementById(id);
    if (!container) continue;
    const links = [
      externalLink(doc, "Google Scholar", data.links.scholar),
      externalLink(doc, "GitHub", data.links.github),
    ].filter(Boolean);
    container.replaceChildren(...links);
  }

  const navGithub = doc.getElementById("nav-github");
  if (navGithub && isSafeExternalUrl(data.links.github)) {
    navGithub.href = data.links.github;
    navGithub.target = "_blank";
    navGithub.rel = "noreferrer noopener";
  }

  renderCollection(doc, "news-list", data.news, (currentDoc, item) => {
    const row = currentDoc.createElement("article");
    row.className = "news-item";
    const time = currentDoc.createElement("time");
    time.dateTime = item.date;
    time.textContent = formatMonthYear(item.date);
    const text = currentDoc.createElement("p");
    text.textContent = item.text;
    const link = externalLink(currentDoc, "Read", item.url);
    row.append(time, text);
    if (link) row.append(link);
    return row;
  });

  renderCollection(doc, "publications-list", data.publications, renderPublication);

  renderCollection(
    doc,
    "experience-list",
    data.experience,
    (currentDoc, item) =>
      renderTimelineItem(currentDoc, item, "role", [
        "dates",
        "organization",
        "location",
      ]),
  );

  renderCollection(
    doc,
    "education-list",
    data.education,
    (currentDoc, item) =>
      renderTimelineItem(currentDoc, item, "degree", [
        "dates",
        "institution",
        "location",
      ]),
  );

  const visibility = visibleSections(data);
  for (const [name, visible] of Object.entries(visibility)) {
    const section = doc.querySelector(`[data-optional-section="${name}"]`);
    const link = doc.querySelector(`[data-optional-link="${name}"]`);
    if (section) section.hidden = !visible;
    if (link) link.hidden = !visible;
  }
}

if (typeof document !== "undefined") {
  renderSite(document, siteData);

  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    links?.classList.toggle("is-open", !open);
  });
  links?.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      toggle?.setAttribute("aria-expanded", "false");
      links.classList.remove("is-open");
    }
  });
}
