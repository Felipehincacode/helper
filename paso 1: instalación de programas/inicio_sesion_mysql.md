# Formas de iniciar sesión en MySQL por consola

## 1) Como `root` usando `sudo` (auth_socket)

```bash
sudo mysql
```

En Ubuntu, `root` suele autenticarse vía `auth_socket`, por eso no pide contraseña.

## 2) Como `root` con contraseña (mysql_native_password)

```bash
mysql -u root -p
```

Si no funciona, cambia el plugin de `root` a contraseña clásica:

```bash
sudo mysql
```

Dentro de MySQL (SQL):

```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'TuContraseñaSegura';
FLUSH PRIVILEGES;
EXIT;
```

Luego:

```bash
mysql -u root -p
```

## 3) Como usuario específico local

```bash
mysql -u tu_usuario -p
```

## 4) Conexión a host/puerto específicos

```bash
mysql -h 127.0.0.1 -P 3306 -u tu_usuario -p
```

## 5) Usando la ruta del socket

```bash
mysql --socket=/var/run/mysqld/mysqld.sock -u root
```

## 6) Comando no interactivo (ejecutar una consulta)

```bash
mysql -u root -p -e "SHOW DATABASES;"
```


