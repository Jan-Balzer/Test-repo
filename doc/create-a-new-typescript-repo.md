<!--
@license
Copyright (c) 2025 CARAT Gesellschaft für Organisation
und Softwareentwicklung mbH. All Rights Reserved.

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Create a new dart repo

## Prepare

In this document, replace all occurences of `ds-new-repo` and `DsNewRepo`
your new repository and main class name

Make sure that the name only contains small letters and `_`

## Clone and prepare the template project

Switch into your dev folders, e.g. `cd ~/dev/ds/`

Clone the ds-template-js project and rename it into `ds-new-repo`

```bash
git clone git@ssh.dev.azure.com:v3/mhk-carat/ds_cdm/ds-template-js ds-new-repo
```

Switch into the ds-new-repo directory

```bash
cd ds-new-repo
```

Update dependencies

```bash
pnpm install
```

## Init git

Delete the existing `.git` folder pointing to `ds-template-js`

```bash
rm -rf .git
```

Initialize git

```bash
git init
```

Stage and Commit

```bash
git add . && git commit -m "Copy ds-template-js"
```

## Create the repo in Azure DevOps

Open <https://dev.azure.com/mhk-carat/ds_cdm/_git>

Head to the top left corner of the screen

Click on `+`

Select `New repository`

At the right side an `Create Repository` side bar appears

Locate the input field named `Repository name`

Click into the input field

Enter the repository name `ds-new-repo`

IMPORTANT: **Uncheck** `Add a README`

Head the bottom right corner of the screen

Click on the blue `Create` button

A screen appears, showing the git URL of the new repo

## Link your local repo to the create repo

Execute these two commands:

```bash
git remote add origin git@ssh.dev.azure.com:v3/mhk-carat/ds_cdm/ds-new-repo
```

```bash
git push -u origin --all
```

## Rename

Rename `ds-template-project` into `ds-new-repo`:

```bash
node scripts/rename-class.js DsTemplateProject DsNewRepo
```

Update goldens

```bash
pnpm updateGoldens
```

## Setup the pipelines

Setup the pipelines as shown in [setup-pipelines.md](.setup-pipelines.md)

## Update the dependency_graph in the ds-cdm repo

Open and follow ['update-dependency-graph.md](./update-dependency-graph.md)

## Update the diagram in the ds-cdm repo

Clone the `ds_cdm` repo:

```bash
cd ~/dev/ds
git clone git@ssh.dev.azure.com:v3/mhk-carat/ds_cdm/ds_cdm
cd ds_cdm
```

Create a branch

```bash
git checkout -b update-repo-diagram
```

Replace `img/cdm_repos.jpg` by the updated diagram downloaded before

Push the changes

```bash
git add img/cdm_repos.jpg
git commit -m"Update cdm_repos.jpg"
git push -u origin update-repo-diagram
```

Visit <https://dev.azure.com/mhk-carat/ds_cdm/_git/ds_cdm/pullrequest>

Create and merge a pull request

Checkout main

```bash
git checkout main
git fetch
git pull
```

Remove the created branch

```bash
git branch -d update-repo-diagram
```
