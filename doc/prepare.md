<!--
@license
Copyright (c) 2025 CARAT Gesellschaft für Organisation
und Softwareentwicklung mbH. All Rights Reserved.

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Prepare

- [Execute the Get Started](#execute-the-get-started)
- [Create a ~/dev/ds folder](#create-a-devds-folder)
- [Use Azure CLI](#use-azure-cli)
  - [Install Azure CLI](#install-azure-cli)
  - [Install Azure DevOps extension](#install-azure-devops-extension)
  - [Login to ds_cdm projectVsc](#login-to-ds_cdm-projectvsc)
  - [For users from different organizations](#for-users-from-different-organizations)
  - [Renew access to Azure devops](#renew-access-to-azure-devops)
- [Install Tools](#install-tools)
  - [Vscode](#vscode)
  - [Node](#node)
  - [PNPM](#pnpm)
  - [Install dart and flutter](#install-dart-and-flutter)
  - [Install gg developer command line](#install-gg-developer-command-line)
  - [WSL and Ubuntu](#wsl-and-ubuntu)
  - [Docker Engine](#docker-engine)
  - [Sqlcmd](#sqlcmd)
  - [SQL Server](#sql-server)
- [Clone the ds-template-js repo to ~/dev/ds](#clone-the-ds-template-js-repo-to-devds)
- [Clone all CDM repos](#clone-all-cdm-repos)
  - [Install Vscode extensions](#install-vscode-extensions)

## Execute the Get Started

Execute the steps described in [CDM | Richte einen Entwicklungsrechners ein](https://www.pm.carat.de/doku/x/O6EXGg)

## Create a ~/dev/ds folder

In the power shell, execute

```bash
mkdir ~/dev
mkdir ~/dev/ds
```

## Use Azure CLI

### Install Azure CLI

```bash
winget install --exact --id Microsoft.AzureCLI
```

Restart Vscode or terminal

### Install Azure DevOps extension

```bash
az extension add --name azure-devops
```

### Login to ds_cdm projectVsc

```bash
az login
```

A question appears:

`Select a subscription and tenant (Type a number or Enter for no changes)`.

Press `Enter`

Enter

```bash
az devops configure --defaults organization=https://dev.azure.com/mhk-carat project=ds_cdm
```

### For users from different organizations

The "az login" command might throw an error, saying you have no subscription. If this happens adjust the login command as follows:

```bash
az login --tenant [TENANT ID] --allow-no-subscription
```

The error should show you a list of all your tenant organizations, including their IDs (the ID is the long number and letter combo and not the short name).
If it does not, follow the instructions of this link: <https://learn.microsoft.com/en-us/azure/azure-portal/get-subscription-tenant-id>

### Renew access to Azure devops

[./renew-access-to-azure-dev-ops.md](./renew-access-to-azure-dev-ops.md)

## Install Tools

### Vscode

Visit <https://code.visualstudio.com/download>

Download and install

### Node

[Install Node on Windows](./install-node-win.md)

[Install Node on Mac](./install-node-mac.md)

### PNPM

#### On Windows: Allow execution of remote signed scripts

Press `Windows button`, type `power shell` and click on `Run as administrator`

Execute

```bash
Set-ExecutionPolicy RemoteSigned
```

When asked, press `J` or `Y`

#### Install pnpm

On Windows:

Press `Windows`

Type `power`

At the right side, select `Open as administrator`

Execute the the following commands

```bash
npm install --global corepack@latest
corepack enable pnpm
```

### Install dart and flutter

Press `Windows`

Enter `power` and press `enter`

Change into `cd ~/dev`

```bash
cd ~/dev
```

Clone flutter

```bash
git clone https://github.com/flutter/flutter.git -b stable
```

Add flutter to path

```bash
setx PATH "%PATH%;%USERPROFILE%\dev\flutter\bin;%USERPROFILE%\AppData\Local\Pub\Cache\bin"
```

Close power shell

Press `Window`

Type `power` and press `Enter`

Type:

```bash
flutter --version
```

Tools should be installed

Type

```bash
dart --version
```

Dart SDK should appear

Add pub cache bin to path:

### Install gg developer command line

In the power shell, execute:

```bash
dart pub global activate gg
```

### WSL and Ubuntu

Read [install-wsl-and-ubuntu.md](install-wsl-and-ubuntu.md)

### Docker Engine

Read [install-docker.md](install-docker.md)

### Sqlcmd

Read [install-sqlcmd.md](install-sqlcmd.md)

### SQL Server

Read [install-sql-server.md](install-sql-server.md)

## Clone the ds-template-js repo to ~/dev/ds

```bash
cd ~/dev/ds
git clone git@ssh.dev.azure.com:v3/mhk-carat/ds_cdm/ds-template-js
```

The following message might appear:

```bash
The authenticity of host 'ssh.dev.azure.com (...)' can't be established.
RSA key fingerprint is SHA256:....
This key is not known by any other names.
Are you sure you want to continue connecting (yes/no/[fingerprint])?
```

Confirm with `yes`

## Clone all CDM repos

```bash
cd ds-template-js
node scripts/clone-all-cdm-repos.js
```

### Install Vscode extensions

```bash
node ./scripts/install-recommended-extensions.js
```

Restart vscode
