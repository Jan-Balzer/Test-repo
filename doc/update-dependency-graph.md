<!--
@license
Copyright (c) 2025 CARAT Gesellschaft für Organisation
und Softwareentwicklung mbH. All Rights Reserved.

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Update the diagram in the ds-cdm repo

Our DevOps repo main page shows a overview of all repos we have. Let's update
this overview.

## Install Vscode drawio plugin

Install `hediet.vscode-drawio` when not already done.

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

Open the project with vscode

```bash
code .
```

Open the file `img/cdm_repos.drawio.png`.

The drawio plugin is started

Edit the changes

Close the file and save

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
