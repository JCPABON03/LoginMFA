# 🔐 LoginMFA - Sistema de Autenticación con MFA (Multi-Factor Authentication)

Proyecto completo de desarrollo de software que implementa un flujo de autenticación seguro utilizando un **Backend en FastAPI (Python)** y un **Frontend en React con Vite (JavaScript)**. La seguridad se complementa mediante la generación de contraseñas hash con Bcrypt nativo, JSON Web Tokens (JWT) y soporte para Autenticación de Dos Factores (2FA/MFA) basada en contraseñas de un solo uso en función del tiempo (TOTP) y códigos QR escaneables mediante aplicaciones como Google Authenticator.

---

## 🚀 Tecnologías Utilizadas

### Backend
- **Python 3.13+**
- **FastAPI** — Framework moderno de alto rendimiento para construir APIs.
- **SQLAlchemy** — ORM para interactuar de forma segura con la base de datos.
- **PostgreSQL** — Sistema de base de datos relacional robusto.
- **Bcrypt nativo & Python-Jose** — Hashing seguro de contraseñas y manejo de JSON Web Tokens (JWT).
- **PyOTP & QRCode (con Pillow)** — Lógica TOTP y renderizado de imágenes de códigos QR.

### Frontend
- **React 18** (Vite como empaquetador y entorno de desarrollo ágil)
- **React Router DOM** — Manejo de navegación y protección de rutas.
- **CSS Nativo** — Estilos organizados modularmente para una interfaz limpia, responsiva y estética.

---

## 📂 Estructura del Proyecto

El repositorio está estructurado siguiendo las mejores prácticas de modularidad, separando las responsabilidades de persistencia de datos, lógica de negocio y presentación:

```text
ProyectoMFA/
├── Backend/                       # Entorno del servidor API
│   ├── app/
│   │   ├── api/                   # Controladores y endpoints HTTP (/register, /login, etc.)
│   │   ├── Core/                  # Seguridad (JWT, Bcrypt) y configuraciones
│   │   ├── Crud/                  # Consultas y persistencia directa a la Base de Datos
│   │   ├── db/                    # Inicialización del motor SQLAlchemy y Sesión DB
│   │   ├── models/                # Modelos de tablas ORM (Clase de Usuario)
│   │   ├── schemas/               # Modelos Pydantic para validación de datos (Input/Output)
│   │   ├── services/              # Lógica de negocio de MFA (Generar e interpretar TOTP/QR)
│   │   └── main.py                # Instancia principal y middleware de FastAPI
│   ├── run.py                     # Script para arrancar el servidor de desarrollo Uvicorn
│   └── requeriments.txt           # Dependencias de Python
├── Fronted/                       # Interfaz de usuario de cliente
│   ├── index.html
│   ├── package.json               # Dependencias de JavaScript y scripts npm
│   ├── vite.config.js             # Configuración del servidor Vite
│   └── src/
│       ├── api/                   # Cliente Axios/Fetch para consumir el Backend
│       ├── Components/            # Componentes reutilizables de UI (Button, Card, Inputs, etc.)
│       ├── context/                # Manejador del estado global de autenticación (AuthContext)
│       ├── Pages/                  # Vistas funcionales (Login, Register, QRSetup, Dashboard)
│       └── styles/                 # Hojas de estilo CSS modulares
└── .gitignore                     # Archivo para excluir entornos virtuales y node_modules
```

---

## 🛠️ Configuración e Instalación

### Requisitos Previos

- Tener instalado **Python 3.13** o superior.
- Tener instalado **Node.js** (versión LTS recomendada).
- Instancia local o remota de **PostgreSQL**.

### 1. Configuración del Backend

Dirígete a la carpeta del Backend:

```bash
cd Backend
```

Crea tu entorno virtual `.venv`:

```bash
python -m venv .venv
```

Activa el entorno virtual:

**Linux/macOS:**
```bash
source .venv/bin/activate
```

**Windows (PowerShell):**
```bash
.venv\Scripts\Activate.ps1
```

Instala todas las dependencias requeridas (incluye drivers de PostgreSQL y librerías nativas para Python 3.13):

```bash
pip install -r requeriments.txt
```

Configura tus variables de entorno. Crea un archivo `.env` en la raíz de `Backend/` basado en la configuración de tus credenciales de PostgreSQL:

```env
DATABASE_URL=postgresql://tu_usuario:tu_contraseña@localhost:5432/ProyectoMFA
SECRET_KEY=tu_clave_secreta_super_larga_para_jwt
ALGORITHM=HS256
```

Inicializa el servidor:

```bash
python run.py
```

El servidor correrá en `http://localhost:8000` con documentación interactiva en `/docs`.

### 2. Configuración del Frontend

Abre una nueva pestaña en tu terminal y dirígete a la carpeta del Frontend:

```bash
cd Fronted
```

Instala los paquetes de Node:

```bash
npm install
```

Inicia el servidor de desarrollo de Vite:

```bash
npm run start
```

La aplicación web estará disponible en `http://localhost:3000` (o el puerto indicado por Vite).

---

## ✨ Funcionalidades Principales

- ✅ Registro e inicio de sesión de usuarios con contraseñas hasheadas mediante Bcrypt.
- ✅ Autenticación basada en JSON Web Tokens (JWT).
- ✅ Activación de MFA/2FA mediante generación de secretos TOTP.
- ✅ Generación de código QR para vincular la cuenta con apps como Google Authenticator.
- ✅ Verificación de código TOTP de un solo uso durante el login.
- ✅ Rutas protegidas en el frontend mediante React Router DOM y contexto de autenticación.

---
