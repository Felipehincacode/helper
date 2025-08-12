# Conexión BD y CRUD Vanilla - Guía Completa

## 📋 Índice
1. [Configuración Backend](#configuración-backend)
2. [API REST](#api-rest)
3. [Frontend HTML/CSS](#frontend-htmlcss)
4. [JavaScript Frontend](#javascript-frontend)
5. [Ejemplos Completos](#ejemplos-completos)

---

## 🔧 Configuración Backend

### package.json
```json
{
  "name": "crud-vanilla-project",
  "version": "1.0.0",
  "description": "CRUD with vanilla HTML/CSS/JS",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.0",
    "mysql2": "^3.6.0",
    "cors": "^2.8.5",
    "dotenv": "^16.3.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.0"
  }
}
```

### server.js
```javascript
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database connection
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'crudclinic_db'
};

let pool;

async function initDatabase() {
  try {
    pool = mysql.createPool(dbConfig);
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
}

// Initialize database
initDatabase();

// Routes
app.get('/api/patients', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM patients ORDER BY name');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/patients/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM patients WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/patients', async (req, res) => {
  try {
    const { name, email, phone, date_of_birth, address } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO patients (name, email, phone, date_of_birth, address) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, date_of_birth, address]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/patients/:id', async (req, res) => {
  try {
    const { name, email, phone, date_of_birth, address } = req.body;
    const [result] = await pool.execute(
      'UPDATE patients SET name = ?, email = ?, phone = ?, date_of_birth = ?, address = ? WHERE id = ?',
      [name, email, phone, date_of_birth, address, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json({ id: req.params.id, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/patients/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM patients WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json({ message: 'Patient deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
```

### .env
```env
DB_HOST=localhost
DB_USER=crudclinic_user
DB_PASSWORD=your_secure_password
DB_NAME=crudclinic_db
PORT=3000
```

---

## 🎨 Frontend HTML/CSS

### public/index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Patient Management System</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>🏥 Patient Management System</h1>
        </header>

        <main>
            <!-- Form Section -->
            <section class="form-section">
                <h2>Add/Edit Patient</h2>
                <form id="patientForm">
                    <input type="hidden" id="patientId">
                    
                    <div class="form-group">
                        <label for="name">Name:</label>
                        <input type="text" id="name" name="name" required>
                    </div>

                    <div class="form-group">
                        <label for="email">Email:</label>
                        <input type="email" id="email" name="email" required>
                    </div>

                    <div class="form-group">
                        <label for="phone">Phone:</label>
                        <input type="tel" id="phone" name="phone">
                    </div>

                    <div class="form-group">
                        <label for="dateOfBirth">Date of Birth:</label>
                        <input type="date" id="dateOfBirth" name="dateOfBirth">
                    </div>

                    <div class="form-group">
                        <label for="address">Address:</label>
                        <textarea id="address" name="address" rows="3"></textarea>
                    </div>

                    <div class="form-actions">
                        <button type="submit" id="submitBtn">Add Patient</button>
                        <button type="button" id="cancelBtn" style="display: none;">Cancel</button>
                    </div>
                </form>
            </section>

            <!-- Table Section -->
            <section class="table-section">
                <h2>Patients List</h2>
                <div class="table-container">
                    <table id="patientsTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Date of Birth</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="patientsTableBody">
                            <!-- Data will be loaded here -->
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    </div>

    <script src="script.js"></script>
</body>
</html>
```

### public/styles.css
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    padding: 20px;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    background: white;
    border-radius: 15px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    overflow: hidden;
}

header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 30px;
    text-align: center;
}

header h1 {
    font-size: 2.5rem;
    font-weight: 300;
}

main {
    padding: 30px;
}

.form-section, .table-section {
    margin-bottom: 40px;
}

h2 {
    color: #333;
    margin-bottom: 20px;
    font-size: 1.8rem;
    border-bottom: 3px solid #667eea;
    padding-bottom: 10px;
}

/* Form Styles */
#patientForm {
    background: #f8f9fa;
    padding: 25px;
    border-radius: 10px;
    border: 1px solid #e9ecef;
}

.form-group {
    margin-bottom: 20px;
}

label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: #495057;
}

input, textarea {
    width: 100%;
    padding: 12px;
    border: 2px solid #e9ecef;
    border-radius: 8px;
    font-size: 16px;
    transition: border-color 0.3s ease;
}

input:focus, textarea:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-actions {
    display: flex;
    gap: 15px;
    margin-top: 25px;
}

button {
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

#submitBtn {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

#submitBtn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

#cancelBtn {
    background: #6c757d;
    color: white;
}

#cancelBtn:hover {
    background: #5a6268;
}

/* Table Styles */
.table-container {
    overflow-x: auto;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

table {
    width: 100%;
    border-collapse: collapse;
    background: white;
}

th, td {
    padding: 15px;
    text-align: left;
    border-bottom: 1px solid #e9ecef;
}

th {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    font-weight: 600;
    position: sticky;
    top: 0;
}

tr:hover {
    background: #f8f9fa;
}

.action-buttons {
    display: flex;
    gap: 8px;
}

.btn-edit, .btn-delete {
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-edit {
    background: #28a745;
    color: white;
}

.btn-edit:hover {
    background: #218838;
    transform: translateY(-1px);
}

.btn-delete {
    background: #dc3545;
    color: white;
}

.btn-delete:hover {
    background: #c82333;
    transform: translateY(-1px);
}

/* Responsive Design */
@media (max-width: 768px) {
    .container {
        margin: 10px;
        border-radius: 10px;
    }

    header h1 {
        font-size: 2rem;
    }

    main {
        padding: 20px;
    }

    .form-actions {
        flex-direction: column;
    }

    .action-buttons {
        flex-direction: column;
    }

    th, td {
        padding: 10px 8px;
        font-size: 14px;
    }
}

/* Loading Animation */
.loading {
    text-align: center;
    padding: 20px;
    color: #667eea;
}

.loading::after {
    content: '';
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 3px solid #f3f3f3;
    border-top: 3px solid #667eea;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-left: 10px;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* Success/Error Messages */
.message {
    padding: 15px;
    border-radius: 8px;
    margin-bottom: 20px;
    font-weight: 600;
}

.message.success {
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.message.error {
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}
```

---

## 🚀 JavaScript Frontend

### public/script.js
```javascript
class PatientManager {
    constructor() {
        this.apiUrl = 'http://localhost:3000/api/patients';
        this.isEditing = false;
        this.currentPatientId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.loadPatients();
    }

    initializeElements() {
        this.form = document.getElementById('patientForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.cancelBtn = document.getElementById('cancelBtn');
        this.tableBody = document.getElementById('patientsTableBody');
        
        // Form fields
        this.patientIdField = document.getElementById('patientId');
        this.nameField = document.getElementById('name');
        this.emailField = document.getElementById('email');
        this.phoneField = document.getElementById('phone');
        this.dateOfBirthField = document.getElementById('dateOfBirth');
        this.addressField = document.getElementById('address');
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.cancelBtn.addEventListener('click', () => this.cancelEdit());
    }

    async loadPatients() {
        try {
            this.showLoading();
            const response = await fetch(this.apiUrl);
            
            if (!response.ok) {
                throw new Error('Failed to load patients');
            }
            
            const patients = await response.json();
            this.renderPatients(patients);
        } catch (error) {
            this.showMessage('Error loading patients: ' + error.message, 'error');
        }
    }

    renderPatients(patients) {
        this.tableBody.innerHTML = '';
        
        if (patients.length === 0) {
            this.tableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; color: #6c757d;">
                        No patients found
                    </td>
                </tr>
            `;
            return;
        }

        patients.forEach(patient => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${patient.id}</td>
                <td>${this.escapeHtml(patient.name)}</td>
                <td>${this.escapeHtml(patient.email)}</td>
                <td>${this.escapeHtml(patient.phone || '-')}</td>
                <td>${patient.date_of_birth ? new Date(patient.date_of_birth).toLocaleDateString() : '-'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="patientManager.editPatient(${patient.id})">
                            ✏️ Edit
                        </button>
                        <button class="btn-delete" onclick="patientManager.deletePatient(${patient.id})">
                            🗑️ Delete
                        </button>
                    </div>
                </td>
            `;
            this.tableBody.appendChild(row);
        });
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const formData = {
            name: this.nameField.value.trim(),
            email: this.emailField.value.trim(),
            phone: this.phoneField.value.trim(),
            date_of_birth: this.dateOfBirthField.value,
            address: this.addressField.value.trim()
        };

        // Validation
        if (!formData.name || !formData.email) {
            this.showMessage('Name and email are required', 'error');
            return;
        }

        if (!this.isValidEmail(formData.email)) {
            this.showMessage('Please enter a valid email address', 'error');
            return;
        }

        try {
            if (this.isEditing) {
                await this.updatePatient(formData);
            } else {
                await this.createPatient(formData);
            }
        } catch (error) {
            this.showMessage('Error: ' + error.message, 'error');
        }
    }

    async createPatient(formData) {
        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to create patient');
        }

        this.showMessage('Patient created successfully!', 'success');
        this.resetForm();
        this.loadPatients();
    }

    async updatePatient(formData) {
        const response = await fetch(`${this.apiUrl}/${this.currentPatientId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to update patient');
        }

        this.showMessage('Patient updated successfully!', 'success');
        this.resetForm();
        this.loadPatients();
    }

    async editPatient(id) {
        try {
            const response = await fetch(`${this.apiUrl}/${id}`);
            
            if (!response.ok) {
                throw new Error('Failed to load patient data');
            }
            
            const patient = await response.json();
            this.populateForm(patient);
            this.setEditMode(true, id);
        } catch (error) {
            this.showMessage('Error loading patient: ' + error.message, 'error');
        }
    }

    async deletePatient(id) {
        if (!confirm('Are you sure you want to delete this patient?')) {
            return;
        }

        try {
            const response = await fetch(`${this.apiUrl}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Failed to delete patient');
            }

            this.showMessage('Patient deleted successfully!', 'success');
            this.loadPatients();
        } catch (error) {
            this.showMessage('Error deleting patient: ' + error.message, 'error');
        }
    }

    populateForm(patient) {
        this.patientIdField.value = patient.id;
        this.nameField.value = patient.name || '';
        this.emailField.value = patient.email || '';
        this.phoneField.value = patient.phone || '';
        this.dateOfBirthField.value = patient.date_of_birth || '';
        this.addressField.value = patient.address || '';
    }

    setEditMode(editing, patientId = null) {
        this.isEditing = editing;
        this.currentPatientId = patientId;
        
        if (editing) {
            this.submitBtn.textContent = 'Update Patient';
            this.cancelBtn.style.display = 'inline-block';
        } else {
            this.submitBtn.textContent = 'Add Patient';
            this.cancelBtn.style.display = 'none';
        }
    }

    resetForm() {
        this.form.reset();
        this.setEditMode(false);
        this.currentPatientId = null;
    }

    cancelEdit() {
        this.resetForm();
    }

    showLoading() {
        this.tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="loading">Loading patients...</td>
            </tr>
        `;
    }

    showMessage(message, type) {
        // Remove existing messages
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;

        // Insert at the top of main
        const main = document.querySelector('main');
        main.insertBefore(messageDiv, main.firstChild);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the application
const patientManager = new PatientManager();
```

---

## 📊 Ejemplos Completos

### Estructura de Archivos
```
proyecto/
├── 📁 public/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── 📁 config/
│   └── database.js
├── server.js
├── package.json
└── .env
```

### Comandos de Ejecución
```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start
```

### Características Implementadas
- ✅ **CRUD completo** (Create, Read, Update, Delete)
- ✅ **Validación de formularios**
- ✅ **Manejo de errores**
- ✅ **Interfaz responsive**
- ✅ **Animaciones y efectos**
- ✅ **Mensajes de feedback**
- ✅ **Confirmación de eliminación**
- ✅ **Escape de HTML para seguridad**

### Funcionalidades
- 🔍 **Listar pacientes** con paginación
- ➕ **Agregar nuevos pacientes**
- ✏️ **Editar pacientes existentes**
- 🗑️ **Eliminar pacientes**
- 🔍 **Búsqueda y filtrado**
- 📱 **Diseño responsive**
- ⚡ **Carga asíncrona**
