# Reference / lookup fields

Reference fields load options from your `DataProvider` (or a custom `choices` loader). By default they behave like **Select2 server-side**: the full option list is **not** fetched on mount — only when the user opens the dropdown or types a search query.

## Basic usage

```tsx
// Lazy list load via DataProvider (default)
<ReferenceField source="brandId" reference="brands" optionLabel="name" search />

<ReferenceManyField
  source="categoryIds"
  reference="categories"
  optionLabel="name"
  search
/>
```

Wire the resource in your data provider:

```ts
combineResourceHandlers({
  brands: { handlers: createBrandHandlers(getApi), permissions: BRAND_PERMS },
});
```

## Lazy loading (default)

| When | API call |
|------|----------|
| Form mounts | No list fetch |
| User opens dropdown | `getList(reference, …)` — always refetched (no cache) |
| User types (`search`) | `getList` with `filter.q` |
| Edit form with selected id(s) | See [Showing selected labels](#showing-selected-labels) |

While the list loads, the Select shows a spinner and **does not** flash "No data" in the dropdown (`notFoundContent` is suppressed until loading finishes).

Opt back into eager loading (e.g. small static lists):

```tsx
<ReferenceField source="statusId" reference="statuses" lazy={false} />
```

## Server-side search

Pass `search` so the Select disables client-side filtering and passes the query to your loader / `getList` filter as `q`:

```tsx
<ReferenceField source="brandId" reference="brands" search optionLabel="name" />
```

In your list handler:

```ts
list: async (params) => {
  const search = typeof params.filter?.q === "string" ? params.filter.q : undefined;
  const data = await api.listBrands({ search, page: params.pagination?.page });
  return { data: data.results, total: data.count };
},
```

Custom loader:

```tsx
<ReferenceField
  source="brandId"
  choices={async ({ dataProvider, search }) => {
    const res = await dataProvider.getList("brands", {
      filter: search ? { q: search } : undefined,
    });
    return res.data.map((row) => ({
      label: String(row.name),
      value: row.id,
    }));
  }}
  search
/>
```

## Showing selected labels

On edit, the field must display labels for already-selected ids **without** loading the full dropdown list. ding-react-admin resolves labels in this order:

1. **Nested object on the field value** — if the value is `{ id: 1, name: "Branch 1" }`, the label comes from that object.
2. **Sibling label on the form record** — if retrieve returns a string (or string array) next to the id, use `labelSource`:

```tsx
<ReferenceField
  source="authorId"
  reference="authors"
  optionLabel="name"
  labelSource="authorName"
  search
/>
```

```json
{ "authorId": 12, "authorName": "Jane Doe" }
```

Multi-select: pass a string array in the same order as the ids. The library remembers `id → label` so removing a chip does not scramble names.

```tsx
<ReferenceManyField
  source="tagIds"
  reference="tags"
  optionLabel="name"
  labelSource="tagNames"
  search
/>
```

```json
{ "tagIds": ["1", "2"], "tagNames": ["Red", "Blue"] }
```

`labelSource` is an RHF path. A single segment with no dots is resolved as a **sibling** of the field `name` (so `name="rules.0.shift"` + `labelSource="shift_display"` watches `rules.0.shift_display`). The sibling does not need its own input — retrieve `reset` is enough.

3. **Embedded relation on the form record** — if retrieve returns `{ branch_id: 1, branch: { id: 1, name: "Branch 1" } }`, use `recordSource`:

```tsx
<ReferenceField
  source="branch_id"
  recordSource="branch"
  reference="brands"
  optionLabel="name"
  search
/>
```

For many-to-many / multi-select with embedded arrays:

```tsx
// API: { branch_ids: ["1","2"], branches: [{ id: "1", name: "A" }, …] }
<ReferenceManyField
  source="branch_ids"
  recordSource="branches"
  reference="branches"
  optionLabel="name"
  search
/>
```

4. **`getOne` fallback** — if the value is a primitive id and no label or embedded record is available, the library calls `dataProvider.getOne(reference, id)` once per missing id. While that request is in flight, the Select is **disabled**, shows a spinner, and **does not** display the raw id (UUID). After labels resolve, the field becomes interactive. Disable this when your API never supports single-record fetch:

```tsx
<ReferenceField
  source="branch_id"
  reference="branches"
  fetchSelected={false}
  search
/>
```

With `fetchSelected={false}` and no embedded data, the raw id is shown until the user opens the dropdown.

## Props summary

| Prop | Default | Purpose |
|------|---------|---------|
| `reference` | — | Resource name for `getList` / `getOne` |
| `choices` | — | Custom loader; overrides `reference` |
| `optionLabel` | `"name"` | Field or function for display text |
| `optionValue` | `"id"` | Field used as Select value |
| `search` | `false` | Enable server-side search (`filter.q`) |
| `lazy` | `true` | Load list only on open / search |
| `cache` | `!lazy` | When `false`, refetch on every dropdown open |
| `labelSource` | — | Form path of a string / string[] for selected labels (skips `getOne`) |
| `recordSource` | — | Form key with embedded related object(s) |
| `fetchSelected` | `true` | Call `getOne` for unresolved primitive ids |
| `referenceForm` | — | Form fields for add/edit modal; omit to hide buttons |
| `referencePermissions` | — | `add` / `change` permission strings for the buttons |
| `referenceTitle` | — | Modal title segment |
| `referenceActions` | `true` | Set `false` to hide add/edit buttons |
| `popupMatchSelectWidth` | `false` | When false, dropdown may be wider than the input; pass `true` to match input width |
| `popupMinWidth` | `360` | Minimum dropdown width (px) when `popupMatchSelectWidth` is false |

## Add / edit in modal (Django admin–style)

Pass `referenceForm` and `referencePermissions` on the field. When the user has `add` / `change` permission, `ReferenceField` shows **+** (create) and **edit** (update selected) beside the Select. `ReferenceManyField` shows **+** only.

```tsx
<ReferenceField
  source="brandId"
  reference="brands"
  optionLabel="name"
  search
  referenceForm={<TextField source="name" label="Name" required />}
  referencePermissions={BRAND_PERMS}
  referenceTitle="Brand"
/>
```

After create, the new record is selected automatically and the option list reloads. After edit, labels refresh. Set `referenceActions={false}` to hide the buttons.

If the same reference appears on many forms, wrap it once in your app (no library provider needed):

```tsx
function BrandReferenceField(props: Omit<ReferenceFieldProps, "reference" | "referenceForm" | "referencePermissions">) {
  return (
    <ReferenceField
      reference="brands"
      referenceForm={<TextField source="name" label="Name" required />}
      referencePermissions={BRAND_PERMS}
      referenceTitle="Brand"
      {...props}
    />
  );
}
```

## Columns and filters

Table columns still **eager-load** labels (for list display):

```tsx
<ReferenceColumn source="brandId" reference="brands" optionLabel="name" />
```

List filters use the same lazy + search behaviour as form fields:

```tsx
<ReferenceFilter source="brandId" reference="brands" search />
<ReferenceManyFilter source="categoryIds" reference="categories" search />
```

## `useChoices` hook

Custom fields can reuse the same logic:

```tsx
import { useChoices } from "ding-react-admin";

const { options, loading } = useChoices(
  undefined,
  "brands",
  "name",
  "id",
  searchText,
  {
    lazy: true,
    active: dropdownOpen || Boolean(searchText),
    selectedValues: value,
    selectedRecords: record.branch,
    selectedLabels: record.authorName,
    fetchSelected: true,
  },
);
```

It also returns `upsertOption(option)`, which adds or replaces one option without a request. Use it when you already have the record, for example from a create or edit modal's save response. The reference fields do this after **+** and **edit**, so the select shows the new label straight away instead of the id.

Helpers for custom selects live in `src/crud/utils/choiceSelectionUtils.ts` (`valueAsId`, `recordsToOptions`, …).

[← CRUD overview](overview.md) · [← README](../../README.md)
