<!--
@license
Copyright (c) 2025 Rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Install SQL Server

MS SQL Server will be installed as a container in a docker engine,
hence the prerequisites are:
[WSL is installed](./install-wsl-and-ubuntu.md)
[docker is installed](./install-docker.md)
[sqlcmd is installed](./install-sqlcmd.md)

## Install & run an image

```bash
  docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=Password123!" -p 1431:1433 --name mssql -d mcr.microsoft.com/mssql/server:2022-latest
```

## Check if the container is running

```bash
  docker ps
```

The result should show one line with a container id and the name of the server image.

## How to start and stop the created mssql container

```bash
  docker start mssql
  docker stop mssql
```

## Test connection from outside

Open Windows PowerShell to conduct these tests

### Test if the server is available

```bash
  Test-NetConnection -ComputerName localhost -Port 1431
```

The answer should show the computer name (localhost) and other information

### Connect to the database

```bash
  sqlcmd -S localhost,1431 -U sa -P "Password123!"
```

If an error occurs, replace 'localhost' with the ip address you get
when entering

```bash
  hostname -I
```

in WSL

### Test the database

After connecting to the database the line in the window should be ">1",
showing that you are on the MS SQL Server.
If you enter the commands

```bash
  SELECT @@VERSION
  GO
```

the result will be similar to "Microsoft SQL Server 2022".

### Exit sqlcmd

```bash
  QUIT
```
