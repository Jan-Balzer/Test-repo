<!--
@license
Copyright (c) 2025 Rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Install Docker engine on WSL (Ubuntu)

We are installing the docker daemon an docker engine only,
we are not installing the docker-desktop program for Windows.

- [Prerequisites](#prerequisites)
  - [Install apt, ca-certificates, curl and gnupg2](#install-apt-ca-certificates-curl-and-gnupg2)
  - [Set OS-specific variables](#set-os-specific-variables)
  - [Restart WSL](#restart-wsl)
  - [Download docker's gpg key](#download-dockers-gpg-key)
- [Download \& install](#download--install)
  - [Download the docker package](#download-the-docker-package)
  - [Install the docker engine](#install-the-docker-engine)
  - [Add your user to the docker group](#add-your-user-to-the-docker-group)
  - [Reboot WSL](#reboot-wsl)
  - [Add \& store a shared directory](#add--store-a-shared-directory)
  - [Create the file daemon.json](#create-the-file-daemonjson)
- [Use docker with docker daemon](#use-docker-with-docker-daemon)
  - [Start \& disown the daemon](#start--disown-the-daemon)
  - [Set the environment variable](#set-the-environment-variable)
  - [In case the daemon has to be stopped](#in-case-the-daemon-has-to-be-stopped)

## Prerequisites

[WSL is installed](./install-wsl-and-ubuntu.md)

### Install apt, ca-certificates, curl and gnupg2

Start WSL

```bash
  sudo apt update
```

```bash
  sudo apt install --no-install-recommends apt-transport-https ca-certificates curl gnupg2
```

### Set OS-specific variables

```bash
  echo ". /etc/os-release" >> ~/.bashrc
```

### Restart WSL

This command must be executed in Windows PowerShell

```bash
  wsl reboot -f
```

WSL will close and you have to open it again,
unless you are using different distros;
This instruction refers to WSL in its standard form (Ubuntu).

### Download docker's gpg key

```bash
  curl -fsSL https://download.docker.com/linux/${ID}/gpg |
  sudo tee /etc/apt/trusted.gpg.d/docker.asc
```

## Download & install

### Download the docker package

```bash
  echo "deb [arch=amd64] https://download.docker.com/linux/${ID} ${VERSION_CODENAME} stable" |
  sudo tee /etc/apt/sources.list.d/docker.list
  sudo apt update
```

### Install the docker engine

```bash
  sudo apt install docker-ce docker-ce-cli containerd.io
```

### Add your user to the docker group

```bash
  sudo usermod -aG docker $USER
```

### Reboot WSL

```bash
sudo reboot -f
```

### Add & store a shared directory

```bash
export DOCKER_DIR=/mnt/wsl/shared-docker
mkdir -pm o=,ug=rwx "$DOCKER_DIR"
chgrp docker "$DOCKER_DIR"
```

```bash
source ~/.bashrc
```

### Create the file daemon.json

```bash
  sudo sh -c 'echo "{\"hosts\": [\"unix:///mnt/wsl/shared-docker/docker.sock\"]}" > /etc/docker/daemon.json'
```

## Use docker with docker daemon

The docker daemon must be running throughout the entire session;
docker and its container can only be started & run when the daemon is running.

### Start & disown the daemon

Directly after installing, the daemon will be running.
Check this with

```bash
  ps aux | grep dockerd
```

The result - when dockerd is running - should be at least one line
'root' pid etc. with 'dockerd' at the end.
Kill the process by its pid, like: sudo kill pid-number

To start and disown (detach it from the current window) the daemon enter

```bash
  sudo dockerd & disown
```

### Set the environment variable

```bash
  # Ensure shared-docker directory exists
  mkdir -p /mnt/wsl/shared-docker
  chmod 777 /mnt/wsl/shared-docker
  export DOCKER_HOST="unix:///mnt/wsl/shared-docker/docker.sock"

  echo 'mkdir -p /mnt/wsl/shared-docker && chmod 777 /mnt/wsl/shared-docker' >> ~/.bashrc
  echo 'export DOCKER_HOST="unix:///mnt/wsl/shared-docker/docker.sock"' >> ~/.bashrc


  sudo sh -c 'echo DOCKER_HOST="unix:///mnt/wsl/shared-docker/docker.sock" >> /etc/environment'
```

### In case the daemon has to be stopped

```bash
  sudo pkill dockerd
```
