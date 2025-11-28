<!--
@license
Copyright (c) 2025 CARAT Gesellschaft für Organisation
und Softwareentwicklung mbH. All Rights Reserved.

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Renew access to Azure Devops on Windows

## Prepare the .npmrc in your home directory

Press `Windows`

Type `power` and press `enter`

Run:

```bash
code ~/.npmrc
```
Head to the top of the Windows

Click on the tab `.npmrc`

A `.npmrc` file appears in the editor.

Replace existing `ds-cdm` entries by the following code:

```npmrc
; begin auth token
//pkgs.dev.azure.com/mhk-carat/ds_cdm/_packaging/ds-cdm/npm/registry/:username=mhk-carat
//pkgs.dev.azure.com/mhk-carat/ds_cdm/_packaging/ds-cdm/npm/registry/:_password=[BASE64_ENCODED_PERSONAL_ACCESS_TOKEN]
//pkgs.dev.azure.com/mhk-carat/ds_cdm/_packaging/ds-cdm/npm/registry/:email=npm requires email to be set but doesn't use the value
//pkgs.dev.azure.com/mhk-carat/ds_cdm/_packaging/ds-cdm/npm/:username=mhk-carat
//pkgs.dev.azure.com/mhk-carat/ds_cdm/_packaging/ds-cdm/npm/:_password=[BASE64_ENCODED_PERSONAL_ACCESS_TOKEN]
//pkgs.dev.azure.com/mhk-carat/ds_cdm/_packaging/ds-cdm/npm/:email=npm requires email to be set but doesn't use the value
; end auth token
```

Keep the file opened.

## Create a Personal Access Token

Open <https://dev.azure.com/mhk-carat/_usersSettings/tokens>

Click on the blue button `New Token`.

Enter a name, e.g. `Dell XPS`.

Check the rights you are needing:

- `Work Items`:
  - `Read`
- `Code`
  - `Read, write`
- `Build`
  - `Read`
- `Release`
  - `Read`
- `Test Management`
  - `Read`
- `Packaging`
  - `Read, write`

Click on the blue `Create` button.

An access token is appearing.

`Copy` the access token.

## Base64 encode the access token

From the power shell prompt run:

```bash
node -e "require('readline').createInterface({input:process.stdin,output:process.stdout,historySize:0}).question('PAT> ',p => { b64=Buffer.from(p.trim()).toString('base64');console.log(b64);process.exit(); })"
```

Paste the access token copied before.

Press `Enter`

An encoded access token is appearing.

`Copy` the encoded access token.

Switch back to the `.npmrc` opened before.

Replace `[BASE64_ENCODED_PERSONAL_ACCESS_TOKEN]` by the base64 encoded version
copied before.

Save the changes.
