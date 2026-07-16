import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { siteData } from "../assets/js/data.js";

test("profile contains the confirmed identity and primary links", () => {
  assert.equal(siteData.profile.name, "Xiaokun Sun");
  assert.equal(siteData.profile.nativeName, "孙晓琨");
  assert.match(siteData.profile.role, /Master Student/);
  assert.match(
    siteData.profile.affiliation,
    /University of Science and Technology of China/,
  );
  assert.equal(siteData.links.github, "https://github.com/sunxk2020");
  assert.match(siteData.links.scholar, /KYOnjMoAAAAJ/);
});

test("initial publications contain verified arXiv records", () => {
  assert.equal(siteData.publications.length, 2);
  assert.deepEqual(
    siteData.publications.map(({ year }) => year),
    [2026, 2026],
  );

  for (const publication of siteData.publications) {
    assert.ok(publication.title);
    assert.ok(publication.authors.includes("Xiaokun Sun"));
    assert.match(publication.resources.paper, /^https:\/\/arxiv\.org\/abs\//);
  }
});

test("experience starts empty so its optional section can hide", () => {
  assert.deepEqual(siteData.experience, []);
});

test("design specification remains present", async () => {
  const spec = await readFile(
    new URL(
      "../docs/superpowers/specs/2026-07-16-personal-homepage-design.md",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(spec, /Editorial Researcher/);
});
