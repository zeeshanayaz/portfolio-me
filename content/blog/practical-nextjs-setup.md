> **Sample article.** Replace this file with your own writing. Metadata lives in `data/blog.json`.

Small teams don't need a big architecture. They need a codebase where the next change is obvious. This is the layout I start from.

## Separate data, components and routes

```text
app/          routes, layouts and metadata
components/   UI, grouped by feature
lib/          data loaders, types and helpers
data/         content as JSON
```

Pages stay thin: they load data through `lib/` and hand it to components.

## Type the data once

Define every content shape in one types file and cast JSON to it in a single loader module. Components never import JSON directly, so a schema change is one edit plus whatever TypeScript flags.

## Default to Server Components

Render on the server and add `"use client"` only to the smallest piece that needs interaction: a menu, a filter, a form. Less JavaScript ships, and data never needs a client fetch.

## Keep pages static

Content that changes when you deploy should be prerendered. Reach for request-time rendering only when a page truly depends on the request.

## Automate the checks

Run the type checker, the linter and a production build in CI on every pull request. A broken build should never reach main.
