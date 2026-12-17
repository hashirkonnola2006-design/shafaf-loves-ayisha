# Shafaf & Ayisha invitation template

The template ships with the original sample event and map link. The countdown is explicitly a sample timer. Preview RSVP and Wishes stay in page memory; nothing is sent to a host or written to a database in the template UI. The original Story video URL is unchanged.

## Preview locally

```sh
npm ci
npm run dev
```

## Reuse for a real invitation

1. In `src/config.js`, replace the names, date/time (including the offset), venue and exact Maps pin, then replace the Story source when the real clip is available.
2. Set `templateMode` to `false` to use the actual date for the countdown and enable real forms.
3. For real submissions, follow [the host database setup](database/README.md) and verify the flow before sharing the guest link. Do not reuse guest records across weddings.
