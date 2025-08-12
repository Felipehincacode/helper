# Crear Proyecto con NPM y Vite - Guía Completa

## 📋 Índice
1. [Requisitos Previos](#requisitos-previos)
2. [Crear Proyecto con NPM](#crear-proyecto-con-npm)
3. [Crear Proyecto con Vite](#crear-proyecto-con-vite)
4. [Tipos de Proyectos Vite](#tipos-de-proyectos-vite)
5. [Configuración Inicial](#configuración-inicial)
6. [Comandos Útiles](#comandos-útiles)
7. [Estructura de Proyecto](#estructura-de-proyecto)
8. [Ejemplos Prácticos](#ejemplos-prácticos)

---

## 🔧 Requisitos Previos

### Verificar Node.js y NPM
```bash
# Verificar versión de Node.js
node --version

# Verificar versión de NPM
npm --version

# Verificar versión de Yarn (opcional)
yarn --version
```

### Instalar Node.js (si no está instalado)
```bash
# En Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# En macOS con Homebrew
brew install node

# En Windows
# Descargar desde https://nodejs.org/
```

---

## 📦 Crear Proyecto con NPM

### Inicializar Proyecto Básico
```bash
# Crear directorio del proyecto
mkdir mi-proyecto
cd mi-proyecto

# Inicializar proyecto NPM
npm init

# Inicializar con valores por defecto
npm init -y
```

### package.json Generado
```json
{
  "name": "mi-proyecto",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC"
}
```

### Agregar Scripts Útiles
```json
{
  "name": "mi-proyecto",
  "version": "1.0.0",
  "description": "Mi proyecto con NPM",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js",
    "test": "jest",
    "build": "echo 'Build process'",
    "lint": "eslint .",
    "format": "prettier --write ."
  },
  "keywords": ["nodejs", "javascript"],
  "author": "Tu Nombre",
  "license": "MIT"
}
```

---

## ⚡ Crear Proyecto con Vite

### Crear Proyecto Vite Básico
```bash
# Crear proyecto con Vite
npm create vite@latest mi-proyecto-vite

# O con yarn
yarn create vite mi-proyecto-vite

# O con pnpm
pnpm create vite mi-proyecto-vite
```

### Navegar al Proyecto
```bash
cd mi-proyecto-vite
npm install
```

### Ejecutar Proyecto
```bash
# Modo desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build
npm run preview
```

---

## 🎯 Tipos de Proyectos Vite

### Vanilla (JavaScript Puro)
```bash
npm create vite@latest mi-proyecto -- --template vanilla
```

### Vanilla TypeScript
```bash
npm create vite@latest mi-proyecto -- --template vanilla-ts
```

### Vue
```bash
npm create vite@latest mi-proyecto -- --template vue
```

### Vue TypeScript
```bash
npm create vite@latest mi-proyecto -- --template vue-ts
```

### React
```bash
npm create vite@latest mi-proyecto -- --template react
```

### React TypeScript
```bash
npm create vite@latest mi-proyecto -- --template react-ts
```

### Preact
```bash
npm create vite@latest mi-proyecto -- --template preact
```

### Preact TypeScript
```bash
npm create vite@latest mi-proyecto -- --template preact-ts
```

### Lit
```bash
npm create vite@latest mi-proyecto -- --template lit
```

### Lit TypeScript
```bash
npm create vite@latest mi-proyecto -- --template lit-ts
```

### Svelte
```bash
npm create vite@latest mi-proyecto -- --template svelte
```

### Svelte TypeScript
```bash
npm create vite@latest mi-proyecto -- --template svelte-ts
```

### Solid
```bash
npm create vite@latest mi-proyecto -- --template solid
```

### Solid TypeScript
```bash
npm create vite@latest mi-proyecto -- --template solid-ts
```

### Qwik
```bash
npm create vite@latest mi-proyecto -- --template qwik
```

### Qwik TypeScript
```bash
npm create vite@latest mi-proyecto -- --template qwik-ts
```

---

## ⚙️ Configuración Inicial

### Instalar Dependencias Comunes
```bash
# Dependencias de desarrollo
npm install -D eslint prettier @types/node

# Dependencias de producción
npm install express cors dotenv

# Para React
npm install react react-dom
npm install -D @types/react @types/react-dom

# Para Vue
npm install vue
npm install -D @vitejs/plugin-vue

# Para TypeScript
npm install -D typescript @types/node
```

### Configurar ESLint
```bash
# Inicializar ESLint
npx eslint --init
```

### .eslintrc.js Ejemplo
```javascript
module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint'],
  rules: {
    'indent': ['error', 2],
    'linebreak-style': ['error', 'unix'],
    'quotes': ['error', 'single'],
    'semi': ['error', 'always'],
  },
};
```

### Configurar Prettier
```bash
# Crear archivo .prettierrc
echo '{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}' > .prettierrc
```

### Configurar TypeScript (tsconfig.json)
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

---

## 🛠️ Comandos Útiles

### Gestión de Dependencias
```bash
# Instalar dependencia
npm install nombre-paquete

# Instalar dependencia de desarrollo
npm install -D nombre-paquete

# Instalar dependencia global
npm install -g nombre-paquete

# Desinstalar dependencia
npm uninstall nombre-paquete

# Actualizar dependencias
npm update

# Ver dependencias obsoletas
npm outdated

# Limpiar caché
npm cache clean --force
```

### Scripts NPM
```bash
# Ejecutar script
npm run nombre-script

# Ejecutar script de forma interactiva
npm run nombre-script -- --watch

# Ver scripts disponibles
npm run

# Ejecutar script sin instalar dependencias
npx nombre-comando
```

### Gestión de Versiones
```bash
# Ver versión actual
npm version

# Incrementar versión patch (1.0.0 -> 1.0.1)
npm version patch

# Incrementar versión minor (1.0.0 -> 1.1.0)
npm version minor

# Incrementar versión major (1.0.0 -> 2.0.0)
npm version major
```

### Publicar Paquete
```bash
# Iniciar sesión en NPM
npm login

# Publicar paquete
npm publish

# Publicar paquete público
npm publish --access public

# Cancelar publicación
npm unpublish nombre-paquete@version
```

---

## 📁 Estructura de Proyecto

### Estructura Básica NPM
```
mi-proyecto/
├── src/
│   ├── index.js
│   ├── utils/
│   └── config/
├── tests/
├── docs/
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
└── .env
```

### Estructura Vite React
```
mi-proyecto-vite/
├── public/
│   ├── vite.svg
│   └── favicon.ico
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── .eslintrc.js
├── .prettierrc
└── README.md
```

### Estructura Vite Vue
```
mi-proyecto-vue/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── views/
│   ├── stores/
│   ├── router/
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 📝 Ejemplos Prácticos

### Ejemplo 1: Proyecto Node.js Básico
```bash
# Crear proyecto
mkdir mi-api
cd mi-api
npm init -y

# Instalar dependencias
npm install express cors dotenv
npm install -D nodemon

# Crear archivo principal
echo 'const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API funcionando!" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});' > index.js

# Actualizar package.json
npm pkg set scripts.start="node index.js"
npm pkg set scripts.dev="nodemon index.js"

# Crear .env
echo 'PORT=3000
NODE_ENV=development' > .env

# Crear .gitignore
echo 'node_modules/
.env
.DS_Store
*.log' > .gitignore
```

### Ejemplo 2: Proyecto React con Vite
```bash
# Crear proyecto React
npm create vite@latest mi-app-react -- --template react

# Navegar al proyecto
cd mi-app-react

# Instalar dependencias
npm install

# Instalar dependencias adicionales
npm install react-router-dom axios
npm install -D @types/react @types/react-dom

# Ejecutar en desarrollo
npm run dev
```

### Ejemplo 3: Proyecto Vue con Vite
```bash
# Crear proyecto Vue
npm create vite@latest mi-app-vue -- --template vue

# Navegar al proyecto
cd mi-app-vue

# Instalar dependencias
npm install

# Instalar dependencias adicionales
npm install vue-router pinia axios
npm install -D @vitejs/plugin-vue

# Ejecutar en desarrollo
npm run dev
```

### Ejemplo 4: Proyecto Full-Stack
```bash
# Crear estructura de proyecto
mkdir mi-proyecto-fullstack
cd mi-proyecto-fullstack

# Crear backend
mkdir backend
cd backend
npm init -y
npm install express cors dotenv mongoose
npm install -D nodemon

# Crear frontend
cd ..
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install axios react-router-dom

# Estructura final
mi-proyecto-fullstack/
├── backend/
│   ├── src/
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    ├── package.json
    └── vite.config.js
```

---

## 🔧 Configuración Avanzada

### Vite Config Personalizado
```javascript
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
```

### Scripts Avanzados en package.json
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext js,jsx,ts,tsx",
    "lint:fix": "eslint . --ext js,jsx,ts,tsx --fix",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "prepare": "husky install"
  }
}
```

---

## 🚀 Despliegue

### Build para Producción
```bash
# Construir proyecto
npm run build

# Previsualizar build
npm run preview

# Servir build localmente
npx serve dist
```

### Variables de Entorno
```bash
# .env.development
VITE_API_URL=http://localhost:3000
VITE_APP_TITLE=Mi App (Dev)

# .env.production
VITE_API_URL=https://api.miapp.com
VITE_APP_TITLE=Mi App
```

---

*💡 **Consejo**: Usa `npm init -y` para crear proyectos rápidamente y luego personaliza el package.json según tus necesidades.*
