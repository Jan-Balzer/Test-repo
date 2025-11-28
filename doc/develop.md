<!--
@license
Copyright (c) 2025 CARAT Gesellschaft für Organisation
und Softwareentwicklung mbH. All Rights Reserved.

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Ticket workflow

- [Checkout main](#checkout-main)
- [Set pull request title](#set-pull-request-title)
- [Create a feature branch](#create-a-feature-branch)
- [Update dependencies](#update-dependencies)
- [Develop \& debug](#develop--debug)
- [Commit](#commit)
- [Increase version](#increase-version)
- [Run tests and build](#run-tests-and-build)
- [Rebase main](#rebase-main)
- [Push changes](#push-changes)
- [Create a pull request](#create-a-pull-request)
- [Code review](#code-review)
- [Checkout main and delete feature branch](#checkout-main-and-delete-feature-branch)
- [Publish to NPM](#publish-to-npm)

## Checkout main

```bash
git checkout main
git fetch
git pull
```

## Set pull request title

Replace `change to public` here and below
by your new pull request title.

## Create a feature branch

```bash
node scripts/create-branch.js "change to public"
```

## Update dependencies

```bash
pnpm update --latest
```

## Develop & debug

- [Debug & debug with Vscode](./debug-with-vscode.md)
- [Update Goldens](./update-goldens.md)
- [Rename classes](./rename-classes.md)
- [Fast coding tricks](./code-fast.md)

## Commit

Use Vscode or another git client to commit your changes

If you have only one change, run

In Vscode, press

```bash
git add .
git commit -am"change to public"
```

## Increase version

```bash
pnpm version patch --no-git-tag-version
git commit -am"Increase version"
```

## Run tests and build

```bash
pnpm run build
```

## Rebase main

```bash
git rebase main
```

## Push changes

```bash
node scripts/push-branch.js
```

## Create a pull request

```bash
node scripts/create-pull-request.js  "change to public"
```

## Add a reviewer

The command before outputs a blue pull request URL

Open this URL in a browser

On the `right side` there is a section called `Reviewers`

Click on `Add`

Select `Required reviewer`

Enter the `last name` of the reviewer and select it

Inform the reviewer via Team to start the review

## Set auto complete

On the top right corner, click on the blue `Auto Complete` button

Click on the drop down with label `Merge type`

Make sure `Delete ... after merging` stays checked.

Click on the blue `Set auto-complete` button.

Wait until the reviewer has reviewed the branch

## Checkout main and delete the feature branch

```bash
node scripts/delete-feature-branch.js
```

## Publish to NPM

If the package is a NPM package publish it to Azure DevOps artifacts

```bash
pnpm publish
```
