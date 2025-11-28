<!--
@license
Copyright (c) 2025 CARAT Gesellschaft für Organisation
und Softwareentwicklung mbH. All Rights Reserved.

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Setup build pipelines & branch policies

## Prepare

In this document, replace all occurences of `ds-my-new-repo` by your
repository name

## Create the pipeline

Open <https://dev.azure.com/mhk-carat/ds_cdm/_git/ds-my-new-repo>

At the left side, click on `Pipelines`

At the top right corner, click on `New pipeline`

Select `Azure Repo Git`

Click into `Filter by keywords`

Enter `ds-my-new-repo`

Click on the appearing `ds-my-new-repo`

At the top right corner click on `Run`

## Enforce case

Open <https://dev.azure.com/mhk-carat/ds_cdm/_settings/repositories>

Click on `ds-my-new-repo`

At the top middle, click on `Policies`

Activate the following options:

- [x] `Case enforcement`

## Allow all members to delete branches of other members and therefore to complete pull requests

At the top middle, click on `Security`

Select `Contributors`

At the right side, locate `Force push (rewrite history, delete branches and tags)`

Click on the `dropdown`

Select `Allow`.

Select `Project Administrators`

At the right side, locate `Force push (rewrite history, delete branches and tags)`

Click on the `dropdown`

Select `Allow`.

## Forbid force pushes on main

Open <https://dev.azure.com/mhk-carat/ds_cdm/_git/ds-my-new-repo>

At the left side, select `Branches`

Locate the `main` branch

Move the mouse over the `main branch row`

At the right side, an `⋮` icon appears

Click on it

Select `Branch Security`

At the left side select `Build Administrators`

At the right side, locate `Force push (rewrite history, delete branches and tags)`

Select `Deny`

At the left side, click `Contributors`

At the right side, locate `Force push (rewrite history, delete branches and tags)`

Select `Deny`

Click outside the dialog to close it

## Enforce Sqashing on merge

Move mouse over the `main` branch row

At the right side the `⋮` is appearing

Click on the `⋮`

Select `Branch policies`

Check `Check for comment resolution`

Check `Limit merge types`

- Apply the following settings
  - [] `Basic merge (no fast-forward)`
  - [] `Rebase and fast-forward`
  - [x] `Squash merge`
  - [ ] `Rebase with merge commit`

## Enforce Merge Requests & Completed pipelines

Scroll down to `Build Validation`

Click on `+`

Below `Build pipeline`, select on `ds-my-new-repo`

Select the following option fields:

- `Trigger` `Automatic (whenever the source branch is updated)`
- `Policy requirement` `Required`
- `Build expiration`: `Immediately when main is updated`

Click on `Save`
