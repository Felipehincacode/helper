# Plantillas DDL SQL - Copia y Pega

## 📋 Índice
1. [Tipos de Datos](#tipos-de-datos)
2. [Crear Base de Datos](#crear-base-de-datos)
3. [Crear Tablas](#crear-tablas)
4. [Restricciones](#restricciones)
5. [Claves Foráneas](#claves-foráneas)
6. [ALTER TABLE](#alter-table)
7. [Eliminar](#eliminar)
8. [Ejemplos Completos](#ejemplos-completos)

---

## 🗂️ Tipos de Datos

### Numéricos
```sql
-- Enteros
TINYINT          -- 1 byte (-128 a 127)
SMALLINT         -- 2 bytes (-32,768 a 32,767)
INT              -- 4 bytes (-2,147,483,648 a 2,147,483,647)
BIGINT           -- 8 bytes (-9,223,372,036,854,775,808 a 9,223,372,036,854,775,807)

-- Decimales
DECIMAL(10,2)    -- Número decimal con 10 dígitos totales, 2 decimales
FLOAT            -- Número de punto flotante
DOUBLE           -- Número de punto flotante de doble precisión

-- Auto-incremento
INT AUTO_INCREMENT
```

### Texto
```sql
CHAR(50)         -- Texto de longitud fija (50 caracteres)
VARCHAR(255)     -- Texto de longitud variable (máximo 255)
TEXT             -- Texto largo (hasta 65,535 caracteres)
LONGTEXT         -- Texto muy largo (hasta 4,294,967,295 caracteres)
```

### Fechas y Tiempo
```sql
DATE             -- Fecha (YYYY-MM-DD)
TIME             -- Hora (HH:MM:SS)
DATETIME         -- Fecha y hora (YYYY-MM-DD HH:MM:SS)
TIMESTAMP        -- Marca de tiempo (automática)
YEAR             -- Año (YYYY)
```

### Otros
```sql
BOOLEAN          -- Verdadero/Falso (0/1)
BLOB             -- Datos binarios
JSON             -- Datos JSON
ENUM('A','B','C') -- Lista de valores permitidos
```

---

## 🗄️ Crear Base de Datos

```sql
-- Crear base de datos
CREATE DATABASE nombre_base_datos;

-- Crear base de datos con codificación específica
CREATE DATABASE nombre_base_datos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Usar base de datos
USE nombre_base_datos;

-- Eliminar base de datos
DROP DATABASE nombre_base_datos;
```

---

## 📊 Crear Tablas

### Plantilla Básica
```sql
CREATE TABLE nombre_tabla (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Plantilla Completa con Todas las Restricciones
```sql
CREATE TABLE nombre_tabla (
    -- Clave primaria
    id INT AUTO_INCREMENT PRIMARY KEY,
    
    -- Campos básicos
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    
    -- Campos numéricos
    edad INT CHECK (edad >= 0 AND edad <= 120),
    salario DECIMAL(10,2) DEFAULT 0.00,
    
    -- Campos de fecha
    fecha_nacimiento DATE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Campos de texto largo
    descripcion TEXT,
    
    -- Campos con valores específicos
    estado ENUM('activo', 'inactivo', 'pendiente') DEFAULT 'activo',
    genero ENUM('M', 'F', 'O'),
    
    -- Campos booleanos
    es_verificado BOOLEAN DEFAULT FALSE,
    
    -- Campos JSON
    datos_adicionales JSON,
    
    -- Índices
    INDEX idx_nombre (nombre),
    INDEX idx_email (email),
    INDEX idx_fecha_registro (fecha_registro)
);
```

---

## 🔒 Restricciones

### NOT NULL
```sql
-- Campo obligatorio
nombre VARCHAR(100) NOT NULL,
email VARCHAR(255) NOT NULL,
```

### UNIQUE
```sql
-- Valor único
email VARCHAR(255) UNIQUE,
codigo_producto VARCHAR(50) UNIQUE,
```

### DEFAULT
```sql
-- Valor por defecto
estado ENUM('activo', 'inactivo') DEFAULT 'activo',
fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
salario DECIMAL(10,2) DEFAULT 0.00,
```

### CHECK
```sql
-- Validación personalizada
edad INT CHECK (edad >= 0 AND edad <= 120),
precio DECIMAL(10,2) CHECK (precio > 0),
email VARCHAR(255) CHECK (email LIKE '%@%'),
```

### AUTO_INCREMENT
```sql
-- Auto-incremento
id INT AUTO_INCREMENT PRIMARY KEY,
codigo INT AUTO_INCREMENT UNIQUE,
```

---

## 🔗 Claves Foráneas

### Crear Clave Foránea al Crear Tabla
```sql
CREATE TABLE pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total DECIMAL(10,2),
    
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);
```

### Agregar Clave Foránea a Tabla Existente
```sql
-- Agregar clave foránea
ALTER TABLE nombre_tabla
ADD CONSTRAINT fk_nombre_tabla_referencia
FOREIGN KEY (columna_local) REFERENCES tabla_referencia(columna_referencia)
ON DELETE CASCADE
ON UPDATE CASCADE;
```

### Opciones de Clave Foránea
```sql
-- CASCADE: Elimina/actualiza registros relacionados
FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE

-- SET NULL: Establece NULL en registros relacionados
FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL

-- RESTRICT: Impide eliminar/actualizar si hay referencias
FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE RESTRICT

-- NO ACTION: Similar a RESTRICT
FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE NO ACTION
```

---

## 🔧 ALTER TABLE

### Agregar Columnas
```sql
-- Agregar una columna
ALTER TABLE nombre_tabla
ADD COLUMN nueva_columna VARCHAR(100) NOT NULL DEFAULT 'valor_default';

-- Agregar múltiples columnas
ALTER TABLE nombre_tabla
ADD COLUMN columna1 VARCHAR(100) NOT NULL,
ADD COLUMN columna2 INT DEFAULT 0,
ADD COLUMN columna3 TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
```

### Modificar Columnas
```sql
-- Cambiar tipo de dato
ALTER TABLE nombre_tabla
MODIFY COLUMN nombre_columna VARCHAR(200) NOT NULL;

-- Cambiar nombre de columna
ALTER TABLE nombre_tabla
CHANGE COLUMN nombre_antiguo nombre_nuevo VARCHAR(100) NOT NULL;

-- Cambiar posición de columna
ALTER TABLE nombre_tabla
MODIFY COLUMN nombre_columna VARCHAR(100) NOT NULL AFTER otra_columna;
```

### Eliminar Columnas
```sql
-- Eliminar una columna
ALTER TABLE nombre_tabla
DROP COLUMN nombre_columna;

-- Eliminar múltiples columnas
ALTER TABLE nombre_tabla
DROP COLUMN columna1,
DROP COLUMN columna2;
```

### Agregar/Eliminar Restricciones
```sql
-- Agregar restricción UNIQUE
ALTER TABLE nombre_tabla
ADD UNIQUE (columna1, columna2);

-- Agregar restricción CHECK
ALTER TABLE nombre_tabla
ADD CONSTRAINT chk_edad CHECK (edad >= 0);

-- Eliminar restricción
ALTER TABLE nombre_tabla
DROP CONSTRAINT nombre_restriccion;
```

### Agregar/Eliminar Índices
```sql
-- Agregar índice
ALTER TABLE nombre_tabla
ADD INDEX idx_nombre (columna1, columna2);

-- Agregar índice único
ALTER TABLE nombre_tabla
ADD UNIQUE INDEX idx_email (email);

-- Eliminar índice
ALTER TABLE nombre_tabla
DROP INDEX idx_nombre;
```

---

## 🗑️ Eliminar

### Eliminar Tablas
```sql
-- Eliminar tabla
DROP TABLE nombre_tabla;

-- Eliminar tabla si existe
DROP TABLE IF EXISTS nombre_tabla;

-- Eliminar múltiples tablas
DROP TABLE tabla1, tabla2, tabla3;
```

### Eliminar Base de Datos
```sql
-- Eliminar base de datos
DROP DATABASE nombre_base_datos;

-- Eliminar base de datos si existe
DROP DATABASE IF EXISTS nombre_base_datos;
```

### Truncar Tabla
```sql
-- Vaciar tabla (mantiene estructura)
TRUNCATE TABLE nombre_tabla;
```

---

## 📝 Ejemplos Completos

### Ejemplo 1: Sistema de Usuarios
```sql
-- Crear base de datos
CREATE DATABASE sistema_usuarios;
USE sistema_usuarios;

-- Tabla de usuarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    fecha_nacimiento DATE,
    telefono VARCHAR(20),
    es_activo BOOLEAN DEFAULT TRUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_ultimo_login TIMESTAMP NULL,
    
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_fecha_registro (fecha_registro)
);

-- Tabla de roles
CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) UNIQUE NOT NULL,
    descripcion TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de relación usuarios-roles
CREATE TABLE usuarios_roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    rol_id INT NOT NULL,
    fecha_asignacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE CASCADE,
    UNIQUE KEY unique_usuario_rol (usuario_id, rol_id)
);
```

### Ejemplo 2: Sistema de Productos
```sql
-- Crear base de datos
CREATE DATABASE tienda_online;
USE tienda_online;

-- Tabla de categorías
CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    es_activa BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de productos
CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(50) UNIQUE NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL CHECK (precio > 0),
    precio_oferta DECIMAL(10,2) CHECK (precio_oferta > 0),
    stock INT DEFAULT 0 CHECK (stock >= 0),
    categoria_id INT NOT NULL,
    es_activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT,
    INDEX idx_codigo (codigo),
    INDEX idx_nombre (nombre),
    INDEX idx_categoria (categoria_id),
    INDEX idx_precio (precio)
);

-- Tabla de imágenes de productos
CREATE TABLE imagenes_productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    producto_id INT NOT NULL,
    url_imagen VARCHAR(500) NOT NULL,
    es_principal BOOLEAN DEFAULT FALSE,
    orden INT DEFAULT 0,
    fecha_subida TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
    INDEX idx_producto (producto_id)
);
```

### Ejemplo 3: Sistema de Ventas
```sql
-- Crear base de datos
CREATE DATABASE sistema_ventas;
USE sistema_ventas;

-- Tabla de clientes
CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dni VARCHAR(20) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE,
    telefono VARCHAR(20),
    direccion TEXT,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    es_activo BOOLEAN DEFAULT TRUE
);

-- Tabla de ventas
CREATE TABLE ventas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero_factura VARCHAR(50) UNIQUE NOT NULL,
    cliente_id INT NOT NULL,
    fecha_venta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    subtotal DECIMAL(10,2) NOT NULL DEFAULT 0,
    impuesto DECIMAL(10,2) NOT NULL DEFAULT 0,
    descuento DECIMAL(10,2) NOT NULL DEFAULT 0,
    total DECIMAL(10,2) NOT NULL DEFAULT 0,
    estado ENUM('pendiente', 'pagada', 'cancelada') DEFAULT 'pendiente',
    metodo_pago ENUM('efectivo', 'tarjeta', 'transferencia') NOT NULL,
    
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE RESTRICT,
    INDEX idx_numero_factura (numero_factura),
    INDEX idx_cliente (cliente_id),
    INDEX idx_fecha_venta (fecha_venta)
);

-- Tabla de detalles de venta
CREATE TABLE detalles_venta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    venta_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL CHECK (cantidad > 0),
    precio_unitario DECIMAL(10,2) NOT NULL CHECK (precio_unitario > 0),
    subtotal DECIMAL(10,2) NOT NULL CHECK (subtotal > 0),
    
    FOREIGN KEY (venta_id) REFERENCES ventas(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE RESTRICT,
    INDEX idx_venta (venta_id),
    INDEX idx_producto (producto_id)
);
```

---

## 🔄 Comandos Útiles

### Ver Estructura de Tabla
```sql
-- Ver estructura de tabla
DESCRIBE nombre_tabla;
-- o
SHOW COLUMNS FROM nombre_tabla;

-- Ver índices de tabla
SHOW INDEX FROM nombre_tabla;

-- Ver claves foráneas
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE REFERENCED_TABLE_SCHEMA = 'nombre_base_datos';
```

### Verificar Restricciones
```sql
-- Ver restricciones de tabla
SELECT 
    CONSTRAINT_NAME,
    CONSTRAINT_TYPE
FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
WHERE TABLE_SCHEMA = 'nombre_base_datos'
AND TABLE_NAME = 'nombre_tabla';
```

---

*💡 **Consejo**: Siempre haz una copia de seguridad antes de ejecutar comandos DDL en producción.*
