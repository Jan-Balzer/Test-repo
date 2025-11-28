<!--
@license
Copyright (c) 2025 Rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Install WSL (and Ubuntu)

- [Install WSL](#install-wsl)
- [Install Ubuntu](#install-ubuntu)
- [Enter username and password](#enter-username-and-password)
- [Start Ubuntu](#start-ubuntu)
- [Helpers](#helpers)
  - [List installed distros](#list-installed-distros)
  - [Command to uninstall Ubuntu](#command-to-uninstall-ubuntu)
  - [Remove WSL as a whole](#remove-wsl-as-a-whole)
  - [Re-install WSL as described above](#re-install-wsl-as-described-above)

Security: Currently, updates for Ubuntu are received on port 80.
This might lead to the company's firewall blocking updates.

## Install WSL

Press `Windows`

Type `wsl` and press `Enter`

Press a button to install WSL

Alternatively, open PowerShell as admin
and type `wsl --install`

Restart your computer

## Install Ubuntu

Type `wsl.exe --install Ubuntu`

## Enter username and password

Enter username `dsdev`

Enter and remember password

## Start Ubuntu

Press `Windows`

Type `wsl` and press `Enter`

Ubuntu image is started automatically

## Helpers

In case something goes wrong, open Windows PowerShell as an administrator

### List installed distros

```bash
  wsl --list --verbose
```

### Command to uninstall Ubuntu

```bash
  wsl --unregister Ubuntu
```

### Remove WSL as a whole

```bash
  dism.exe /online /disable-feature /featurename:Microsoft-Windows-Subsystem-Linux /norestart
  dism.exe /online /disable-feature /featurename:VirtualMachinePlatform /norestart

```

### Re-install WSL as described above

Before re-installing WSL the computer should be re-started.
