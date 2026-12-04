> **Sample article.** Replace this file with your own writing. Metadata lives in `data/blog.json`.

Adding an assistant to an app that already has users is different from building a chatbot demo. The app has auth, offline states, analytics and a release cycle measured in store reviews. This note covers four decisions: where the model call lives, how to stream answers, how to handle failure and how to roll out.

## Keep the model call on your server

Never ship a provider API key inside a mobile binary. Put a thin endpoint in front of the model:

- It holds the key and the system prompt, so both can change without an app release.
- It can rate-limit per user and log usage for cost tracking.
- It can swap models or providers behind a stable contract.

```ts
const answer = await client.messages.create({
  model,
  max_tokens: 1024,
  messages: [{ role: "user", content }],
});
```

## Stream into native UI

Users judge an assistant by time to first word. Stream tokens from your endpoint with server-sent events and append them to a text view. On Android, collect the stream into a `StateFlow`; on iOS, use an `AsyncStream`. Render markdown only once the message is complete, so layout doesn't jump on every token.

## Design for failure

### Offline and timeouts

Show the question immediately, mark it as pending and retry when the connection returns. Put a timeout on the whole request, not only the connection.

### Wrong answers

Give users a way to flag a bad answer and send the conversation ID with it. That feedback becomes your evaluation set.

## Ship behind a flag

Roll out to a small percentage first, watch cost per active user and error rates, then widen the rollout.
