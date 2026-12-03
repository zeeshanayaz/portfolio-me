> **Sample article.** Replace this file with your own writing. Metadata lives in `data/blog.json`.

Compose is fast by default, but a few patterns quietly multiply recompositions. These are the fixes that made the biggest difference in real screens.

## Make parameters stable

Compose skips a composable when its inputs haven't changed, but only if it can prove they are stable. A `List<T>` parameter is treated as unstable, so the composable recomposes every time its parent does.

- Use immutable collections, or wrap the list in a class annotated with `@Immutable`.
- Prefer passing the few fields a row needs over the whole model.

## Give lazy lists stable keys

Without keys, inserting an item at the top of a `LazyColumn` shifts every item's identity. Pass `key = { it.id }` so Compose can move items instead of rebuilding them.

```kotlin
LazyColumn {
    items(habits, key = { it.id }) { habit ->
        HabitRow(habit)
    }
}
```

## Defer state reads

Reading scroll state in composition recomposes on every pixel. Read it inside a lambda instead, for example in `Modifier.offset { }` or `graphicsLayer { }`, so only layout or drawing runs again.

## Measure before and after

Turn on recomposition counts in the Layout Inspector and record a baseline profile. Fix the hottest screen first.
