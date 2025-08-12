# Poblar Base de Datos con CSV - Guía Completa

## 📋 Índice
1. [Requisitos Previos](#requisitos-previos)
2. [Instalación de Dependencias](#instalación-de-dependencias)
3. [Configuración de Base de Datos](#configuración-de-base-de-datos)
4. [Estructura del Proyecto](#estructura-del-proyecto)
5. [Scripts de Importación](#scripts-de-importación)
6. [Manejo de Errores](#manejo-de-errores)
7. [Ejemplos Prácticos](#ejemplos-prácticos)
8. [Optimización](#optimización)

---

## 🔧 Requisitos Previos

### Dependencias Necesarias
```bash
npm install mysql2 fs path csv-parser dotenv
```

### Estructura de Archivos
```
proyecto/
├── 📁 data/
│   ├── patients.csv
│   ├── doctors.csv
│   └── appointments.csv
├── 📁 scripts/
│   ├── importPatients.js
│   ├── importDoctors.js
│   └── importAppointments.js
├── 📁 config/
│   └── database.js
├── .env
└── package.json
```

---

## 📦 Instalación de Dependencias

### package.json
```json
{
  "name": "csv-import-project",
  "version": "1.0.0",
  "description": "CSV to MySQL import scripts",
  "main": "index.js",
  "scripts": {
    "import:patients": "node scripts/importPatients.js",
    "import:doctors": "node scripts/importDoctors.js",
    "import:appointments": "node scripts/importAppointments.js",
    "import:all": "npm run import:patients && npm run import:doctors && npm run import:appointments"
  },
  "dependencies": {
    "mysql2": "^3.6.0",
    "csv-parser": "^3.0.0",
    "dotenv": "^16.3.0"
  }
}
```

### Instalación
```bash
npm install
```

---

## 🗄️ Configuración de Base de Datos

### config/database.js
```javascript
const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'crudclinic_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Crear pool de conexiones
const pool = mysql.createPool(dbConfig);

// Función para probar conexión
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connection successful');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
}

// Función para cerrar pool
async function closePool() {
  await pool.end();
  console.log('🔌 Database pool closed');
}

module.exports = {
  pool,
  testConnection,
  closePool
};
```

### .env
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=crudclinic_user
DB_PASSWORD=your_secure_password
DB_NAME=crudclinic_db
```

---

## 📁 Estructura del Proyecto

### Ejemplo de CSV - patients.csv
```csv
id,name,email,phone,date_of_birth,address,emergency_contact,emergency_phone
1,John Doe,john.doe@email.com,555-0101,1990-05-15,123 Main St,Alice Doe,555-0102
2,Jane Smith,jane.smith@email.com,555-0202,1985-08-22,456 Oak Ave,Bob Smith,555-0203
3,Mike Johnson,mike.j@email.com,555-0303,1992-12-10,789 Pine Rd,Carol Johnson,555-0304
```

### Ejemplo de CSV - doctors.csv
```csv
id,name,email,phone,specialty_id,license_number
1,Dr. Sarah Wilson,sarah.wilson@clinic.com,555-1001,1,MD123456
2,Dr. Robert Brown,robert.brown@clinic.com,555-1002,2,MD123457
3,Dr. Lisa Davis,lisa.davis@clinic.com,555-1003,1,MD123458
```

### Ejemplo de CSV - appointments.csv
```csv
id,patient_id,doctor_id,appointment_date,appointment_time,status,notes
1,1,1,2024-01-15,10:00:00,scheduled,Regular checkup
2,2,2,2024-01-16,14:30:00,confirmed,Follow-up appointment
3,3,1,2024-01-17,09:00:00,scheduled,First consultation
```

---

## 📜 Scripts de Importación

### scripts/importPatients.js
```javascript
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { pool, testConnection, closePool } = require('../config/database');

async function importPatients() {
  console.log('🚀 Starting patients import...');
  
  // Verificar conexión
  const isConnected = await testConnection();
  if (!isConnected) {
    console.error('❌ Cannot proceed without database connection');
    process.exit(1);
  }

  const results = [];
  const csvFilePath = path.join(__dirname, '../data/patients.csv');

  try {
    // Leer archivo CSV
    await new Promise((resolve, reject) => {
      fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', (data) => {
          // Validar datos antes de agregar
          if (data.name && data.email) {
            results.push({
              name: data.name.trim(),
              email: data.email.trim(),
              phone: data.phone || null,
              date_of_birth: data.date_of_birth || null,
              address: data.address || null,
              emergency_contact: data.emergency_contact || null,
              emergency_phone: data.emergency_phone || null
            });
          } else {
            console.warn('⚠️ Skipping row with missing required fields:', data);
          }
        })
        .on('end', resolve)
        .on('error', reject);
    });

    console.log(`📊 Found ${results.length} valid patient records`);

    // Insertar datos en la base de datos
    if (results.length > 0) {
      const connection = await pool.getConnection();
      
      try {
        // Preparar query de inserción
        const insertQuery = `
          INSERT INTO patients (name, email, phone, date_of_birth, address, emergency_contact, emergency_phone)
          VALUES (?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE
            name = VALUES(name),
            phone = VALUES(phone),
            date_of_birth = VALUES(date_of_birth),
            address = VALUES(address),
            emergency_contact = VALUES(emergency_contact),
            emergency_phone = VALUES(emergency_phone)
        `;

        let insertedCount = 0;
        let updatedCount = 0;

        for (const patient of results) {
          try {
            const [result] = await connection.execute(insertQuery, [
              patient.name,
              patient.email,
              patient.phone,
              patient.date_of_birth,
              patient.address,
              patient.emergency_contact,
              patient.emergency_phone
            ]);

            if (result.affectedRows === 1) {
              insertedCount++;
            } else if (result.affectedRows === 2) {
              updatedCount++;
            }
          } catch (error) {
            console.error(`❌ Error inserting patient ${patient.name}:`, error.message);
          }
        }

        console.log(`✅ Import completed: ${insertedCount} inserted, ${updatedCount} updated`);

      } finally {
        connection.release();
      }
    }

  } catch (error) {
    console.error('❌ Import failed:', error.message);
    process.exit(1);
  } finally {
    await closePool();
  }
}

// Ejecutar si es llamado directamente
if (require.main === module) {
  importPatients();
}

module.exports = { importPatients };
```

### scripts/importDoctors.js
```javascript
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { pool, testConnection, closePool } = require('../config/database');

async function importDoctors() {
  console.log('🚀 Starting doctors import...');
  
  const isConnected = await testConnection();
  if (!isConnected) {
    console.error('❌ Cannot proceed without database connection');
    process.exit(1);
  }

  const results = [];
  const csvFilePath = path.join(__dirname, '../data/doctors.csv');

  try {
    await new Promise((resolve, reject) => {
      fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', (data) => {
          if (data.name && data.email && data.specialty_id && data.license_number) {
            results.push({
              name: data.name.trim(),
              email: data.email.trim(),
              phone: data.phone || null,
              specialty_id: parseInt(data.specialty_id),
              license_number: data.license_number.trim()
            });
          } else {
            console.warn('⚠️ Skipping row with missing required fields:', data);
          }
        })
        .on('end', resolve)
        .on('error', reject);
    });

    console.log(`📊 Found ${results.length} valid doctor records`);

    if (results.length > 0) {
      const connection = await pool.getConnection();
      
      try {
        const insertQuery = `
          INSERT INTO doctors (name, email, phone, specialty_id, license_number)
          VALUES (?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE
            name = VALUES(name),
            phone = VALUES(phone),
            specialty_id = VALUES(specialty_id)
        `;

        let insertedCount = 0;
        let updatedCount = 0;

        for (const doctor of results) {
          try {
            const [result] = await connection.execute(insertQuery, [
              doctor.name,
              doctor.email,
              doctor.phone,
              doctor.specialty_id,
              doctor.license_number
            ]);

            if (result.affectedRows === 1) {
              insertedCount++;
            } else if (result.affectedRows === 2) {
              updatedCount++;
            }
          } catch (error) {
            console.error(`❌ Error inserting doctor ${doctor.name}:`, error.message);
          }
        }

        console.log(`✅ Import completed: ${insertedCount} inserted, ${updatedCount} updated`);

      } finally {
        connection.release();
      }
    }

  } catch (error) {
    console.error('❌ Import failed:', error.message);
    process.exit(1);
  } finally {
    await closePool();
  }
}

if (require.main === module) {
  importDoctors();
}

module.exports = { importDoctors };
```

### scripts/importAppointments.js
```javascript
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { pool, testConnection, closePool } = require('../config/database');

async function importAppointments() {
  console.log('🚀 Starting appointments import...');
  
  const isConnected = await testConnection();
  if (!isConnected) {
    console.error('❌ Cannot proceed without database connection');
    process.exit(1);
  }

  const results = [];
  const csvFilePath = path.join(__dirname, '../data/appointments.csv');

  try {
    await new Promise((resolve, reject) => {
      fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', (data) => {
          if (data.patient_id && data.doctor_id && data.appointment_date && data.appointment_time) {
            results.push({
              patient_id: parseInt(data.patient_id),
              doctor_id: parseInt(data.doctor_id),
              appointment_date: data.appointment_date,
              appointment_time: data.appointment_time,
              status: data.status || 'scheduled',
              notes: data.notes || null
            });
          } else {
            console.warn('⚠️ Skipping row with missing required fields:', data);
          }
        })
        .on('end', resolve)
        .on('error', reject);
    });

    console.log(`📊 Found ${results.length} valid appointment records`);

    if (results.length > 0) {
      const connection = await pool.getConnection();
      
      try {
        const insertQuery = `
          INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, notes)
          VALUES (?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE
            status = VALUES(status),
            notes = VALUES(notes)
        `;

        let insertedCount = 0;
        let updatedCount = 0;

        for (const appointment of results) {
          try {
            const [result] = await connection.execute(insertQuery, [
              appointment.patient_id,
              appointment.doctor_id,
              appointment.appointment_date,
              appointment.appointment_time,
              appointment.status,
              appointment.notes
            ]);

            if (result.affectedRows === 1) {
              insertedCount++;
            } else if (result.affectedRows === 2) {
              updatedCount++;
            }
          } catch (error) {
            console.error(`❌ Error inserting appointment:`, error.message);
          }
        }

        console.log(`✅ Import completed: ${insertedCount} inserted, ${updatedCount} updated`);

      } finally {
        connection.release();
      }
    }

  } catch (error) {
    console.error('❌ Import failed:', error.message);
    process.exit(1);
  } finally {
    await closePool();
  }
}

if (require.main === module) {
  importAppointments();
}

module.exports = { importAppointments };
```

---

## 🛠️ Script Principal de Importación

### scripts/importAll.js
```javascript
const { importPatients } = require('./importPatients');
const { importDoctors } = require('./importDoctors');
const { importAppointments } = require('./importAppointments');

async function importAll() {
  console.log('🚀 Starting complete data import...\n');
  
  try {
    // Importar en orden para respetar dependencias
    console.log('📋 Step 1: Importing patients...');
    await importPatients();
    
    console.log('\n📋 Step 2: Importing doctors...');
    await importDoctors();
    
    console.log('\n📋 Step 3: Importing appointments...');
    await importAppointments();
    
    console.log('\n🎉 All imports completed successfully!');
    
  } catch (error) {
    console.error('❌ Import process failed:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  importAll();
}

module.exports = { importAll };
```

---

## ⚠️ Manejo de Errores

### utils/errorHandler.js
```javascript
class ImportError extends Error {
  constructor(message, row, data) {
    super(message);
    this.name = 'ImportError';
    this.row = row;
    this.data = data;
  }
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateDate(dateString) {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
}

function validatePhone(phone) {
  if (!phone) return true; // Phone is optional
  const phoneRegex = /^[\d\-\+\(\)\s]+$/;
  return phoneRegex.test(phone);
}

function logError(error, context = '') {
  console.error(`❌ Error ${context}:`, {
    message: error.message,
    row: error.row,
    data: error.data,
    timestamp: new Date().toISOString()
  });
}

module.exports = {
  ImportError,
  validateEmail,
  validateDate,
  validatePhone,
  logError
};
```

---

## 📊 Ejemplos Prácticos

### Ejemplo: Importación con Validación
```javascript
const { validateEmail, validateDate, ImportError } = require('./utils/errorHandler');

// En tu script de importación
.on('data', (data) => {
  try {
    // Validar email
    if (!validateEmail(data.email)) {
      throw new ImportError('Invalid email format', data);
    }
    
    // Validar fecha
    if (data.date_of_birth && !validateDate(data.date_of_birth)) {
      throw new ImportError('Invalid date format', data);
    }
    
    results.push({
      name: data.name.trim(),
      email: data.email.trim(),
      date_of_birth: data.date_of_birth || null
    });
    
  } catch (error) {
    if (error instanceof ImportError) {
      console.warn(`⚠️ Skipping invalid row: ${error.message}`);
    } else {
      throw error;
    }
  }
})
```

### Ejemplo: Importación con Transacciones
```javascript
async function importWithTransaction(data) {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    for (const item of data) {
      await connection.execute('INSERT INTO table_name (field1, field2) VALUES (?, ?)', 
        [item.field1, item.field2]);
    }
    
    await connection.commit();
    console.log('✅ Transaction committed successfully');
    
  } catch (error) {
    await connection.rollback();
    console.error('❌ Transaction rolled back:', error.message);
    throw error;
  } finally {
    connection.release();
  }
}
```

---

## ⚡ Optimización

### Importación en Lotes (Batch Import)
```javascript
async function batchImport(data, batchSize = 100) {
  const connection = await pool.getConnection();
  
  try {
    for (let i = 0; i < data.length; i += batchSize) {
      const batch = data.slice(i, i + batchSize);
      
      const values = batch.map(item => [item.field1, item.field2]);
      const placeholders = batch.map(() => '(?, ?)').join(', ');
      
      const query = `INSERT INTO table_name (field1, field2) VALUES ${placeholders}`;
      
      await connection.execute(query, values.flat());
      
      console.log(`✅ Processed batch ${Math.floor(i / batchSize) + 1}`);
    }
    
  } finally {
    connection.release();
  }
}
```

### Script de Ejecución
```bash
# Ejecutar importación individual
npm run import:patients
npm run import:doctors
npm run import:appointments

# Ejecutar todas las importaciones
npm run import:all

# O ejecutar directamente
node scripts/importAll.js
```

---

## 📝 Notas Importantes

### Orden de Importación
1. **Especialidades** (si no existen)
2. **Pacientes**
3. **Médicos** (depende de especialidades)
4. **Citas** (depende de pacientes y médicos)
5. **Pagos** (depende de citas)

### Validaciones Recomendadas
- ✅ Verificar formato de email
- ✅ Validar fechas
- ✅ Comprobar números de teléfono
- ✅ Verificar existencia de registros relacionados
- ✅ Manejar valores nulos/vacíos

### Mejores Prácticas
- 🔒 Usar variables de entorno para credenciales
- 📊 Procesar en lotes para archivos grandes
- ⚠️ Implementar manejo de errores robusto
- 🔄 Usar transacciones cuando sea necesario
- 📝 Registrar logs detallados
- 🧪 Probar con datos de muestra primero
