# Archived database overwrite scripts

The scripts in this directory are disabled and retained for historical reference only. They read local JSON files and can overwrite the MongoDB `articles` collection by deleting existing documents and inserting the JSON contents.

Do not run these scripts in production. MongoDB is the source of truth for published articles.

Archived scripts:

- `seed-articles.js`
- `sync-json-to-mongodb.mjs`
- `sync-all-to-atlas.mjs`
