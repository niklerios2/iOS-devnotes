---
name: ios-devnotes
description: >-
  Author and maintain the iOS Dev Notes Docusaurus site (Swift / SwiftUI / UIKit):
  plan topic depth, enrich existing pages without duplication, split/restructure
  sidebars, and prefer visual/interactive MDX. Use when adding or editing docs in
  this repo, reviewing book/course material for the site, working under docs/,
  sidebars.ts, or src/components/, or when the user brings iOS topics to document.
---

# iOS Dev Notes

Personal living handbook for iOS development. Chat with the user in **Russian**. Write documentation body in **English**.

## Site map

Top-level navbar sections (each has its own sidebar):

- `docs/swift/` → `swiftSidebar`
- `docs/swiftui/` → `swiftuiSidebar`
- `docs/uikit/` → `uikitSidebar`

Future pillars may appear (Foundation, Combine, …). Do not invent new top-level sections unless the user asks; keep structure ready to extend.

Update `sidebars.ts` whenever pages/categories are added, renamed, or moved.

## Workflow (every topic)

1. **Inventory** — search `docs/` for existing coverage of the topic/API. Prefer enriching an existing page over creating a parallel one.
2. **Scope with the user** — propose depth, key features, pitfalls, and version notes (Swift / iOS deltas vs older books). Ask if book chapter/page context is needed.
3. **Plan** — agree on page outline and placement (which section/sidebar). Only then write.
4. **Iterate** — add content in reviewable chunks; wait for user review before large follow-ups.
5. **Restructure when needed** — if a page grows too large or mixes concerns, split into a category/subpages or relocate sections. Preserve narrative order; do not append unrelated blobs at the end.

Books often overlap. New reading = **merge into the right places** in the existing narrative, not duplicate sections.

## Page shape

Default skeleton (adapt per topic; omit a section only if it truly does not apply):

1. **Overview** — what / why / when + **Availability** (min Swift / iOS SDK when relevant)
2. **Mental model** — 2–4 sentences: the idea in plain language before details
3. **Where it sits** — where this fits in a typical app (e.g. App → Scene → VC/View → Model) and what talks to it
4. **Key concepts** — diagrams, callouts, quotes
5. **Code** — focused Swift snippets (`swift` fences), with availability where it differs from the page default
6. **Common mistakes** — frequent beginner pitfalls for this topic (not only the happy path)
7. **Old way → current way** — legacy vs modern approach when books/APIs diverge (delegates→async, GCD→structured concurrency, UIKit pattern→SwiftUI equivalent, etc.)
8. **Pitfalls & version notes** — API/OS/language differences (call out the exact version at the change)
9. **See also** — cross-links to related notes (including other top-level sections)
10. **Sources** — citations (required when material came from books/articles/docs)

Prefer a short **Mental model** + **Where it sits** early on every non-trivial page — they help a beginner orient before deep detail.

## Availability (Swift / iOS)

State the minimum **Swift** and/or **iOS SDK** the page (or feature) assumes — same idea as Apple’s Availability.

- Page-level: short **Availability** line near the top (Overview), e.g. `iOS 15+ · Swift 5.5+`.
- Feature/API that needs a higher bar than the page: note it **inline** at that section or snippet (admonition or bold lead-in), e.g. `Requires iOS 17+` / `Swift 5.9+`.
- Behavior or API that **changed** in a later release: spell the version at that spot (`Since iOS 16…`, `Deprecated in iOS 18…`, `Replaced by … in Swift 6`).
- Do not invent versions — use Apple docs / release notes; if unsure, ask the user or mark as unverified.

## Cross-links

Pages should link to related notes across the handbook, especially where frameworks meet:

- Parallel topics: UIKit lifecycle ↔ SwiftUI lifecycle (and similar pairs).
- Bridging / type mapping: e.g. `Int` → `NSNumber` when an API needs the Foundation object.
- Prefer Docusaurus doc links (`[text](/docs/…)` or `@site` / doc id links) over raw GitHub URLs.
- When creating a page that has an obvious counterpart in another section, add **See also** links both ways once the target exists (or leave a planned link and add the reverse when the second page lands).
- Prefer a short cross-link over duplicating the same explanation in two sections.

Page style: not a wall of text. Enrich with:

- highlighted code snippets
- diagrams / images
- clear section breaks
- admonitions (info/tip/warning)
- blockquotes (e.g. Apple documentation)
- custom React visuals when interaction helps

**Visualization first.** Prefer a scheme or interactive diagram over long prose when explaining lifecycles, run loops, GCD, app launch, MVC/MVP, etc. Proactively suggest interactive React inserts when they would clarify; place them under `src/components/` and import from MDX.

Apple docs diagrams: reuse when useful (credit in Sources). Otherwise use other authoritative sources or build our own (especially interactive).

## Content kinds

Expect a mix: API/class notes, method usage examples, architecture patterns (e.g. MVP), and “under the hood” flows (cold start → first view controller). Match depth and visuals to the kind.

## Sources & provenance

List sources at the **end of the page** under `## Sources`.

Use **stable source IDs** so moves/splits keep attribution:

```md
## Sources

- `apple-uiviewcontroller` — Apple, UIViewController — https://developer.apple.com/...
- `book-xyz-ch4` — Author, Book Title, Ch. 4 (Year)
```

For substantial book-derived or third-party blocks, place an HTML comment on or above the block:

```md
<!-- source-ref: book-xyz-ch4 -->
```

**Agent rules:**

- When **adding** content from a source, add/update its ID in `## Sources` and mark major blocks with `source-ref`.
- When **moving or splitting** content, migrate the related `source-ref` comments **and** ensure every referenced ID still appears in the target page’s `## Sources` (merge lists; do not drop IDs).
- When **deleting** the last block that used an ID, remove that ID from `## Sources`.
- Do not invent fake URLs; if only a book chapter is known, cite title/author/chapter/year.

Optional later: a shared registry file — not required until ID collisions become painful.

## Implementation notes

- Stack: Docusaurus 3, MDX, `baseUrl: /iOS-devnotes/`, dark default, Apple-blue primary.
- Swift highlighting is enabled; use `swift` code fences.
- Interactive widgets: React components in `src/components/`, imported in MDX.
- After structural doc changes, keep sidebars and internal links consistent; run `npm run build` when the change set is non-trivial.

## Anti-patterns

- Russian body text in docs (chat is Russian; docs are English)
- Duplicate pages for the same API/topic
- Dumping new book notes only at the bottom of a page
- Huge prose with no diagram/snippet where a visual would do
- New top-level navbar section without user approval
- Orphan `source-ref` IDs or Sources entries left behind after edits
- Features/snippets without availability when the API is version-gated
- Version deltas mentioned vaguely (“in newer iOS”) without a concrete version
- Missing See also / cross-links when a clear counterpart page already exists
- Jumping into API/details with no mental model or “where it sits”
- Teaching only the legacy approach when a current replacement exists (or only the new API with no bridge from older books)
