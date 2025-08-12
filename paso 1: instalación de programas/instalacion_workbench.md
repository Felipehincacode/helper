# Instalación de MySQL Workbench en Ubuntu

## Opción 1: APT (simple)

```bash
sudo apt update
sudo apt install -y mysql-workbench
```

## Opción 2: Snap (alternativa)

```bash
sudo snap install mysql-workbench-community
```

## Opción 3: Paquete .deb (desde sitio oficial)

1) Descarga el `.deb` desde el sitio oficial de MySQL Workbench.

2) Instálalo (resuelve dependencias si es necesario):

```bash
sudo dpkg -i mysql-workbench-community_*.deb
sudo apt --fix-broken install -y
```

## Ejecutar Workbench

```bash
mysql-workbench
```

O desde el menú de aplicaciones: "MySQL Workbench".


