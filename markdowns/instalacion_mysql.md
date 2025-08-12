# Instalación de MySQL en Ubuntu

## Requisitos previos

- Se recomienda actualizar el índice de paquetes antes de instalar:

```bash
sudo apt update && sudo apt upgrade -y
```

## Opción 1: Instalar con APT (recomendado)

```bash
sudo apt install -y mysql-server
```

- Verificar servicio y habilitar al inicio:

```bash
sudo systemctl status mysql
sudo systemctl enable --now mysql
```

- Asegurar la instalación:

```bash
sudo mysql_secure_installation
```

## Opción 2: Instalar con Snap (alternativa)

Nota: La disponibilidad y mantenimiento del snap de MySQL puede variar.

```bash
sudo snap install mysql
```

- Verificar instalación:

```bash
snap list mysql
```

## Opción 3: Instalar mediante paquete .deb (repositorio oficial de Oracle)

1) Descargar el configurador del repo de MySQL (versiones cambian con el tiempo):

```bash
wget https://dev.mysql.com/get/mysql-apt-config_0.8.32-1_all.deb
```

2) Instalar el paquete y seleccionar componentes (usa las teclas de flecha/espacio para marcar y Enter para confirmar):

```bash
sudo dpkg -i mysql-apt-config_0.8.32-1_all.deb
sudo apt update
```

3) Instalar el servidor MySQL desde ese repo:

```bash
sudo apt install -y mysql-server
```

Si `dpkg` reporta dependencias rotas:

```bash
sudo apt --fix-broken install -y
```

## Comandos útiles

```bash
mysql --version                   # Ver versión
sudo systemctl restart mysql      # Reiniciar servicio
sudo journalctl -u mysql -e       # Logs del servicio
```

## Post-instalación rápida

- Ejecuta `sudo mysql_secure_installation` para:
  - Establecer contraseña de `root` (si aplica)
  - Eliminar usuarios anónimos
  - Deshabilitar login remoto de `root` (opcional)
  - Eliminar base de datos de prueba


