# Sortable Table — PR Notes

All P0s done. Also did tri-state sort and dynamic page size (P1/P2) since I had time.

I've seen this pattern play out a lot in my career: a prototype goes over well, and then it gets rushed straight into production before anyone circles back to build it "the right way." When that happens, code built loosely just means more cleanup later, and you rarely get the chance to re-architect it properly once it's live and depended on. So even on something explicitly scoped as a prototype, I try to use solid practices from the start — it means less rework and fewer surprises if this ever does end up going further than intended.

## Beyond the minimum ask

Things I built that weren't strictly required:

- Tri-state sort (asc/desc/none), not just ascending-only.
- Dynamic page size dropdown — also lets you inject your own custom page size options instead of being locked to the defaults.
- Server-side sorting instead of just sorting whatever page happened to be loaded — more correct, more work.
- Added a real total count to `getCities` — without it, you can calculate where a page _starts_ (offset math), but not where the whole result set _ends_. That's what lets pagination show "Page X of Y" and correctly disable Next on the actual last page, instead of a bare has-more flag that just guesses.
- Extra accessibility beyond the obvious: `aria-sort` kept in sync with real state, `aria-label`s on icon-only buttons, `<nav>` landmark instead of a generic footer, a visually-hidden table caption, and an implicit-label pattern on the page size dropdown specifically so it won't collide if this table's ever rendered twice on one page.

## Design/product tradeoffs

- The goal was to decouple `SortableTable` from any specific dataset. It's generic, takes `columns` + `data` as props, doesn't own any state — sort/page state lives in `App`, gets passed down. Means this exact table could be reused for something completely different — an employees list, payroll runs — by just defining new columns and passing different data, no changes to `SortableTable` itself. Also easier to test in isolation, since it doesn't know anything about APIs or where its data comes from.
- `Column<T>` = `accessorKey`, `label`, `sortable`, `cell` (render function). Similar idea to TanStack Table's column defs, just simpler. TanStack's `cell` gets a whole context object with a `getValue()` that caches the computed cell value so it's not recalculated on every re-render — useful for huge tables with expensive per-cell computations. Mine just hands `cell` the row directly, no caching, because you're only ever rendering one page's worth of rows at a time (10, 20, 50 — whatever the page size is set to), not thousands — the problem that render-level caching solves doesn't exist at this scale.
- Sorting happens server-side, not on just the current page client-side. Client-side would've been wrong — "sort by population" would just reorder whatever 10 rows happened to load, not actually surface the highest-population cities.
- Tri-state sort: click cycles asc → desc → none, not just asc-only. This was heavily implied by the requirements (P1 explicitly calls out toggling between ascending, descending, or no sort), but in a real job I'd actually clarify this behavior with product/design rather than just inferring it from a spec doc.
- `TableMessage` is a reusable component for no data or errors, instead of two separate ones. Error gets `role="alert"` so screen readers announce it immediately — that's for something urgent. Empty results aren't urgent, just a normal search outcome, so it doesn't get the same interrupt-and-announce treatment.
- `searchCities` pulled out of `App` into its own function instead of inline — not tangled up in `useCallback` deps, easier to test on its own.
- Skipped: multi-column sort, first/last page jump buttons — both explicitly lower priority (P2/P3) in the requirements.

## Testing

Testing here is bare-bones given time constraints — what exists mostly proves things render, not that they behave correctly under real conditions. If I had more time, here's specifically where I'd expand:

- **`useDebounce`** — the one exception, actually solid: 3 tests covering the update-after-delay case, confirming it does NOT update before the threshold (proves debouncing is real, not just eventual state change), and a rapid-changes case proving the timer resets and only the final value applies.
- **`getCities`** — decent coverage for limit/offset/filter (case-insensitive search, offset boundaries, the "error" trigger), but zero coverage of the new sort logic. Needs: ascending/descending on a string field, ascending/descending on the numeric `population` field specifically (numeric sort is where naive string-comparison bugs hide — "9" sorting after "10" alphabetically), and confirming no-sort-params returns original order.
- **`TableMessage`** — reasonably covered: both empty and error variants, including the `role="alert"` distinction.
- **`TablePagination`** — currently just a smoke test (checks the right elements exist). Doesn't test actual behavior: clicking Previous/Next calls `onPageChange` with the right value, buttons are disabled at page 1 / last page, changing the page-size dropdown calls `onPageSizeChange`.
- **`SortableTable`** — no tests at all yet. Needs: headers render from the `columns` prop, row data renders via each column's `cell` function, empty data shows `TableMessage`, an `errorMessage` shows `TableMessage` in error mode, clicking a sortable header calls `onSortClick` with the right key.
- **`TableHeaderSort`** — no tests at all yet. Needs: non-sortable column renders a plain `<th>` with no click handler and no `aria-sort`; sortable + inactive shows `aria-sort="none"`; sortable + active-ascending/descending shows the right `aria-sort` value and icon; clicking calls `onSortClick`.

Same story for utilities as components — the logic that most needs dedicated, isolated tests (the sort comparator inside `getCities`, specifically) is exactly what's currently untested, since it was built late and testing got cut for time.

## Performance

- Hand-rolled debounce (no lodash), fires 150ms after last keystroke, per the requirement.
- Pushed sorting to the server side because that's how it would be done in production. You shouldn't be loading large datasets into the browser and managing sorting and filtering there — it's not performant.
- Moved the search input's keystroke state into its own `SearchInput` component instead of `App` owning it directly. Originally, every keystroke updated state in `App`, which meant `App` (and everything under it) re-rendered on every character typed. Now that state, plus the debounce, lives inside `SearchInput` itself — `App` only re-renders once the debounced value actually settles, not on every keystroke.
- Configurable page size (default 10, adjustable via the dropdown) instead of rendering every matching result. The original starter code rendered up to 10,000 unthrottled rows per keystroke before any of this existed — pagination is a direct fix for that.
- `onSearch`, `onPageSizeChange`, `onSortClick` in `App` are all wrapped in `useCallback`, so React reuses the same function reference across re-renders instead of creating a new one every time — this is what actually makes `SearchInput`'s `memo` effective. A new function reference on every render would've defeated the memoization entirely.
- `DEFAULT_PAGE_SIZE_OPTIONS` is a module-level constant, not recreated as a new array literal inside the component on every render.

## Browser support

- Not tested cross-browser beyond normal dev usage in Chrome. Nothing used here is exotic (no bleeding-edge CSS/JS), so this should render fine on Chromium-based browsers. Haven't verified Safari/Firefox specifically.

## Accessibility

Accessibility was built in throughout — labels tied to inputs, `aria-sort` on sortable headers, `role="alert"` on errors, a visually-hidden table caption, `aria-label`s on icon-only buttons, and a `<nav>` landmark for pagination.

Scanning for what's still missing, here's what I'd add next:

- **Keyboard support for sortable headers.** Sorting currently only works by mouse click — `<th onClick={...}>` has no `tabIndex`, no keyboard handler, and no `role="button"`. A `<th>` isn't natively focusable, so a keyboard-only user can't tab to a column and press Enter/Space to sort. The real fix is probably a refactor — put an actual `<button>` inside the `<th>` rather than trying to bolt keyboard support onto a `<th>` with `tabIndex`/`onKeyDown`/`role="button"`. A native button gets focus, Enter/Space activation, and correct semantics for free, instead of reimplementing all of that by hand.
- **Live region for search/sort results.** When results update after a search or sort — especially since it happens async, 150ms after typing stops — a screen reader user gets no announcement that the table changed. An `aria-live="polite"` region (e.g., "24 results found") would close that gap.
- **Verify focus indicators aren't suppressed.** Haven't explicitly checked whether any CSS resets or custom styles accidentally remove the browser's default focus outline on interactive elements (search input, pagination buttons, sortable headers once keyboard-accessible). Worth a manual tab-through check.
- **Verify color contrast**, particularly the error-state text and any muted/disabled button states, against WCAG AA (4.5:1 for normal text) — not yet checked with a contrast tool.

## Code readability

- Clear folder separation: `components/SortableTable/` (table, header-sort, message, pagination — each with its own CSS module and test file), `components/SearchInput/`, `api/getCities.ts` + `api/searchCities.ts`.
- `SearchInput` is memoized — works because its `onSearch` prop is a stable `useCallback` reference. `SortableTable` is NOT memoized on purpose — its data changes almost every render (search/sort/page all change it), so memo wouldn't help there.
- CSS Modules throughout, matches existing repo convention.
- `Column<T>` and `SortableTable<T>` use TypeScript generics, so the table stays fully typed against whatever data shape it's given — no runtime cost (types are compile-time only), but it catches mismatches (wrong field name, wrong type in a `cell` function) at build time instead of silently failing or needing `any`.

## Steps needed to make this production-ready

- Add tests for sort logic and the table components.
- Add multi-column sort, first/last page buttons.
- Wrap the API calls with something like TanStack Query for caching — right now every search/sort/page change just refetches from scratch, nothing's cached.
- Pull the whole data management layer out of `App` — search term, sort, page state, the fetch itself, error handling — into a generic hook that takes any fetcher function. Same search/sort/paginate pattern could then work for other tables, not just cities.
- Consider React 19's `use()` + Suspense instead of the current `useEffect`-driven fetch.
- Consider virtualization (e.g., react-window) if an "all" or very large page-size option were ever added — not needed at the current fixed page sizes.
- Mobile: table scrolls horizontally instead of squishing, per the mockup. For a real product I'd consider a whole mobile layout system instead — something like stacked cards per row, or column hiding/prioritization — rather than just horizontal scroll on the same table structure. Would need design input either way.
