# ds-catalog-db activity log

This is an activity log for the `ds-catalog-db` project.

Guidelines:

- Add new entries are at the end
- Start `##` headlines with the date e.g. `## 2025-02-25` followed by a description
- Use sub headlines `###` to structure steps
- Use collaps commands `Cmd+kj` and `Cmd+k2` or `Cmd+k3` to jump quickly

## 2025-02-25 Add architecture diagram

- For ticket `CDM-344` we need an architecture diagram showing the data flows of
  the lib.

## 2025-02-26 Use yalc to test dependencies locally

### Install yalc

We made changes in `ds-catalog-db` that we want to test in `ds-data-hub`.

`npm link` did fail. So we checkout an alternative called `yalc.`

<https://www.npmjs.com/package/yalc/v/1.0.0-pre.23>

Important install all dependencies first:

```bash
npm install
```

Install yalc

Publish package locally:

### Publish ds-catalog-db with yalc

Add `.yalc` and `yalc.lock` to `.gitignore`

```bash
npx yalc publish
```

Confirm with `y`, when not yet installed.

### Process and publish ds-catalog-mg with yalc

Head over to `ds-catalog-mg`.

Add `.yalc` and `yalc.lock` to `.gitignore`

Add local ds-catalog-db dependency using yalc:

```bash
npm install
npx yalc add ds-catalog-db
```

Publish local ds-catalog-mg

```bash
npx yalc publish
```

### Process and publish ds-data-hub with yalc

Header over to `ds-data-hub`

Add `.yalc` and `yalc.lock` to `.gitignore`.

Add local `ds-catalog-db` and `ds-catalog-mg` dependency using yalc:

```bash
npm install
npx yalc add ds-catalog-db ds-catalog-mg
```

Now ds-data-hub should work with the local versions.

Test changes.

When everything works and the dependencies are published, yalc deps can be removed:

Open `package.json` and replace the `yalc` references by the actual versions.
