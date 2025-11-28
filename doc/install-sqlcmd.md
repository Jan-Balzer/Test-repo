<!--
@license
Copyright (c) 2025 CARAT Gesellschaft für Organisation
und Softwareentwicklung mbH. All Rights Reserved.

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Install sqlcmd tool on Windows & Linux (Ubuntu)

In order to test the connection to the MS SQL Server
you need to install sqlcmd

## Install sqlcmd on Windows

You only need to install sqlcmd if you have neither Azure Cloud Shell
nor SQL Server Management Studio installed.
Both have sqlcmd integrated.

Go to the download page for sqlcmd:
<https://learn.microsoft.com/en-us/sql/tools/sqlcmd/sqlcmd-download-install?view=sql-server-ver17&tabs=windows>

Follow the instructions.

## Install sqlcmd on Linux (Ubuntu)

### Enter superuser mode

```bash
  sudo su
```

### Import gpg keys

```bash
  curl https://packages.microsoft.com/keys/microsoft.asc | sudo tee /etc/apt/trusted.gpg.d/microsoft.asc
```

### Register the Microsoft Ubuntu repository

```bash
  curl https://packages.microsoft.com/config/ubuntu/18.04/prod.list | tee /etc/apt/sources.list.d/mssql-release.list
```

### Exit the superuser mode

```bash
  exit
```

### Update and install the mssql tools including sqlcmd

```bash
  sudo apt-get update
  sudo apt-get install mssql-tools18 unixodbc-dev
```

Accept licensing terms

### Add path to the environment

```bash
  echo 'export PATH="$PATH:/opt/mssql-tools18/bin"' >> ~/.bashrc
  source ~/.bashrc
```
