# $PROJECT_NAME$ - Evaluation Repository

## 📋 Table of Contents
- [Description](#description)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [License](#license)

---

## 🎯 Description

**$PROJECT_NAME$ - $BUSINESS_TYPE$ Management System**

$PROJECT_NAME$ is a web application developed for $COMPANY_NAME$ that allows efficient management of $BUSINESS_OPERATION$.

### Problem Solved
Previously, $DATA_TYPE$ information was stored in Excel files with redundant, inconsistent data and no defined data model, which caused:
- Difficulty finding information
- Errors in $OPERATION_TYPE$
- Duplicate information
- Lack of control over $ENTITIES$

### Implemented Solution
- **Data normalization** up to 3NF to eliminate redundancies
- **Optimized relational database model**
- **Complete web application** with secure login and CRUD operations
- **Advanced queries** for data analysis
- **Bulk data import** from CSV/XLSX files

### Technologies Used
- **Backend**: Node.js + Express
- **Database**: MySQL
- **Frontend**: HTML + Bootstrap
- **Authentication**: bcrypt for password hashing
- **Project Management**: Azure DevOps Boards

---

## 🔧 Prerequisites

Before running this project, make sure you have the following installed:

### Required Software
- **Node.js** (v18.0.0 or higher)
- **MySQL** (v8.0 or higher)
- **Git** (for version control)

### Optional Tools
- **MySQL Workbench** (for database management)
- **Postman** (for API testing)
- **VS Code** (recommended editor)

### Installation Commands
```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check MySQL version
mysql --version
```

---

## 🚀 Installation

### 1. Clone the Repository
```bash
# Clone the repository
git clone $REPOSITORY_URL$

# Navigate to project directory
cd $PROJECT_NAME$

# Install dependencies
npm install
```

### 2. Database Setup
```bash
# Start MySQL service
sudo systemctl start mysql

# Access MySQL as root
sudo mysql

# Create database
CREATE DATABASE $DATABASE_NAME$;

# Create user for the application
CREATE USER '$DB_USER$'@'localhost' IDENTIFIED BY '$DB_PASSWORD$';
GRANT ALL PRIVILEGES ON $DATABASE_NAME$.* TO '$DB_USER$'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 3. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit environment variables
nano .env
```

**Required Environment Variables:**
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=$DATABASE_NAME$
DB_USER=$DB_USER$
DB_PASSWORD=$DB_PASSWORD$

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=$JWT_SECRET$
JWT_EXPIRES_IN=24h

# File Upload Configuration
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=10485760

# Default Admin User
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
ADMIN_EMAIL=admin@$DOMAIN$.com
```

### 4. Database Migration
```bash
# Run database migrations
npm run db:migrate

# Seed initial data
npm run db:seed
```

### 5. Start the Application
```bash
# Development mode
npm run dev

# Production mode
npm start

# Build for production
npm run build
```

---

## 📁 Project Structure

```
$PROJECT_NAME$/
├── 📁 backend/
│   ├── 📁 controllers/        # Route controllers
│   ├── 📁 models/             # Database models
│   ├── 📁 routes/             # API routes
│   ├── 📁 middleware/         # Custom middleware
│   ├── 📁 config/             # Configuration files
│   ├── 📁 utils/              # Utility functions
│   └── server.js
├── 📁 frontend/
│   ├── 📁 public/             # Static files
│   ├── 📁 pages/              # HTML pages
│   └── 📁 assets/             # Images, icons, etc.
├── 📁 database/
│   ├── 📁 migrations/         # Database migrations
│   ├── 📁 seeds/              # Database seeds
│   └── schema.sql             # Complete database schema
├── 📁 docs/                   # Documentation
├── 📁 data/                   # Sample data
├── 📁 tests/                  # Test files
├── package.json
├── .env.example
└── README.md
```

---

## 🎮 Usage

### Starting the Development Server
```bash
# Start both frontend and backend
npm run dev

# Start only backend
npm run server

# Start only frontend
npm run client
```

### Available Scripts
```bash
# Development
npm run dev          # Start development server
npm run server       # Start only backend server
npm run build        # Build for production

# Database
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database with initial data

# Testing
npm run test         # Run all tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage

# Linting
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
```

---

## 🔌 API Documentation

### Base URL
```
Development: http://localhost:3000/api
Production: https://$DOMAIN$/api
```

### Authentication
JWT token-based authentication is used for all protected endpoints.

### Endpoints

#### Authentication
```http
POST   /api/auth/login     # User login
POST   /api/auth/logout    # User logout
GET    /api/auth/verify    # Verify token
```

#### Main Entities
```http
GET    /api/$ENTITY$/              # Get all $ENTITY$
GET    /api/$ENTITY$/:id           # Get $ENTITY$ by ID
POST   /api/$ENTITY$/              # Create new $ENTITY$
PUT    /api/$ENTITY$/:id           # Update $ENTITY$
DELETE /api/$ENTITY$/:id           # Delete $ENTITY$
```

#### Reports
```http
GET    /api/reports/$REPORT_TYPE$   # Get $REPORT_TYPE$ report
GET    /api/reports/filter          # Filter data by criteria
```

### Example API Calls
```javascript
// Login
fetch('/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    username: 'admin',
    password: 'password123'
  })
});

// Create new $ENTITY$
fetch('/api/$ENTITY$', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + token
  },
  body: JSON.stringify({
    name: 'Example',
    description: 'Description'
  })
});
```



---



---

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure
```
tests/
├── 📁 unit/              # Unit tests
├── 📁 integration/       # Integration tests
└── 📁 fixtures/          # Test data
```

---



---



---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Contact

- **Name**: $YOUR_NAME$
- **Email**: $YOUR_EMAIL$
- **GitHub**: [@$GITHUB_USERNAME$](https://github.com/$GITHUB_USERNAME$)

---

## 🎯 Project Deliverables

### Evaluation Requirements:

1. **Documentation**
   - Normalization process up to 3NF
   - Entity-relationship model
   - Azure DevOps Boards planning

2. **Database**
   - Complete SQL script with normalized tables
   - Primary and foreign keys
   - Appropriate constraints and data types

3. **Backend API**
   - Node.js + Express with CRUD endpoints
   - bcrypt authentication
   - Environment variables (.env)
   - Advanced queries implementation

4. **Frontend**
   - HTML + Bootstrap
   - Secure login with validation
   - Complete CRUD operations
   - Intuitive and responsive interface

5. **Advanced Features**
   - Bulk data import from CSV (required)
   - XLSX import (optional)
   - Advanced queries implementation
   - Data validation

### Key Features Implemented:
- 🔐 **Secure login** with bcrypt
- 📅 **Complete CRUD** operations
- 👥 **Entity management**
- 💰 **Payment system**
- 📊 **Advanced queries** for reports
- 📁 **Bulk data import**
- 🎨 **Responsive interface** with Bootstrap

---

## 🔧 Customization Guide

### Variables to Replace:
- `$PROJECT_NAME$` - Your project name
- `$BUSINESS_TYPE$` - Type of business (clinic, gym, store, etc.)
- `$COMPANY_NAME$` - Company name
- `$BUSINESS_OPERATION$` - What the system manages
- `$DATA_TYPE$` - Type of data being managed
- `$OPERATION_TYPE$` - Type of operations
- `$ENTITIES$` - Main entities in your system
- `$ENTITY$` - Generic entity name
- `$REPORT_TYPE$` - Type of reports
- `$REPOSITORY_URL$` - Your repository URL
- `$DATABASE_NAME$` - Database name
- `$DB_USER$` - Database user
- `$DB_PASSWORD$` - Database password
- `$JWT_SECRET$` - JWT secret key
- `$DOMAIN$` - Your domain
- `$YOUR_NAME$` - Your name
- `$YOUR_EMAIL$` - Your email
- `$GITHUB_USERNAME$` - Your GitHub username

---

## 🔄 Updates and Maintenance

**TODO: Add your update schedule and maintenance notes**

---

*Last updated: [Current Date]*
*Version: 1.0.0*
