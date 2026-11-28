# 🎓 Plataforma Académica – Universidad Tecnológica XYZ

## Producto Académico 3

| | |
|---|---|
| **Universidad** | Universidad Continental |
| **Curso** | Desarrollo de aplicaciones Web |
| **Docente** | Christian Alonso Vega Cervantes |
| **Estudiante** | Eli Abiu Condori Quispe |
| **Tipo de producto** | Proyecto |
| **Fecha de entrega** | 29 de noviembre de 2026 |

---

## 📌 Descripción

Backend basado en **microservicios** que expone servicios **RESTful** para la gestión de **estudiantes** y **cursos** de la Universidad Tecnológica XYZ.

Cada microservicio es independiente: tiene su propio servidor, su propia base de datos y se puede desplegar por separado, lo que permite escalabilidad y mantenimiento por componente.

## 📑 Contenido

1. [Tecnologías](#-tecnologías)
2. [Arquitectura](#-arquitectura)
3. [Requisitos previos](#-requisitos-previos)
4. [Pasos para ejecutar el proyecto](#-pasos-para-ejecutar-el-proyecto)
5. [Pruebas automatizadas](#-pruebas-automatizadas)
6. [Endpoints](#-endpoints)
7. [Modelo de datos](#-modelo-de-datos)
8. [Solución de problemas](#-solución-de-problemas)
9. [Control de versiones](#-control-de-versiones)
10. [Autor](#-autor)

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| Node.js | Entorno de ejecución |
| Express.js | Framework para la API REST |
| PostgreSQL | Base de datos relacional |
| Jest y Supertest | Pruebas automatizadas |
| Git y GitHub | Control de versiones |
| Visual Studio Code | Editor de código |

## 🏗️ Arquitectura

```
proyecto-uc-pa3/
├── estudiantes-service/     → puerto 3001 · BD: estudiantes_db
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── db.js
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── repositories/
│   ├── tests/
│   ├── sql/init.sql
│   └── package.json
├── cursos-service/          → puerto 3002 · BD: cursos_db
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── db.js
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── repositories/
│   ├── tests/
│   ├── sql/init.sql
│   └── package.json
├── .gitignore
└── README.md
```

| Microservicio | Puerto | Base de datos | Ruta base |
|---|---|---|---|
| Estudiantes | 3001 | `estudiantes_db` | `/api/v1/estudiantes` |
| Cursos | 3002 | `cursos_db` | `/api/v1/cursos` |

Cada servicio sigue una arquitectura por capas:

- **routes**: define las rutas HTTP.
- **controllers**: valida los datos y arma las respuestas.
- **repositories**: ejecuta las consultas SQL a la base de datos.

## ✅ Requisitos previos

Instala lo siguiente antes de empezar:

- [Node.js](https://nodejs.org/) v18 o superior
- [PostgreSQL](https://www.postgresql.org/download/) v14 o superior
- [Git](https://git-scm.com/)
- (Opcional) [Postman](https://www.postman.com/) para probar los endpoints

Verifica las versiones instaladas:

```bash
node -v
npm -v
psql --version
git --version
```

## 🚀 Pasos para ejecutar el proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/Abiu77/proyecto-uc-pa3.git
cd proyecto-uc-pa3
```

### 2. Crear las bases de datos

Abre una terminal y ejecuta (reemplaza `postgres` si usas otro usuario):

```bash
psql -U postgres -c "CREATE DATABASE estudiantes_db;"
psql -U postgres -c "CREATE DATABASE cursos_db;"
```

Crea las tablas en cada base de datos con el script SQL de cada servicio:

```bash
psql -U postgres -d estudiantes_db -f estudiantes-service/sql/init.sql
psql -U postgres -d cursos_db -f cursos-service/sql/init.sql
```

### 3. Configurar las variables de entorno

Cada microservicio necesita su propio archivo `.env` en la raíz de su carpeta.

**`estudiantes-service/.env`**

```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_NAME=estudiantes_db
```

**`cursos-service/.env`**

```env
PORT=3002
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_NAME=cursos_db
```

> ⚠️ Reemplaza `tu_contraseña` por la contraseña de tu usuario de PostgreSQL. Los archivos `.env` no se suben a GitHub porque están en el `.gitignore`.

### 4. Instalar dependencias

```bash
cd estudiantes-service
npm install
cd ../cursos-service
npm install
cd ..
```

### 5. Ejecutar los microservicios

Abre **dos terminales**, una para cada servicio.

**Terminal 1 – Estudiantes**

```bash
cd estudiantes-service
npm start
```

**Terminal 2 – Cursos**

```bash
cd cursos-service
npm start
```

Si todo está bien verás en consola:

```
Estudiantes service en puerto 3001
Cursos service en puerto 3002
```

### 6. Verificar que funcionan

```bash
curl http://localhost:3001/health
curl http://localhost:3002/health
```

Ambos deben responder:

```json
{ "status": "ok" }
```

## 🧪 Pruebas automatizadas

Las pruebas usan **Jest** y **Supertest**. Cada prueba vacía las tablas antes de ejecutarse (`TRUNCATE`), por lo que **no deben correrse contra tus datos reales**. Crea bases de datos exclusivas para pruebas:

```bash
psql -U postgres -c "CREATE DATABASE estudiantes_test_db;"
psql -U postgres -c "CREATE DATABASE cursos_test_db;"
psql -U postgres -d estudiantes_test_db -f estudiantes-service/sql/init.sql
psql -U postgres -d cursos_test_db -f cursos-service/sql/init.sql
```

Ejecuta las pruebas indicando la base de datos de prueba.

**Linux / macOS / Git Bash**

```bash
cd estudiantes-service
DB_NAME=estudiantes_test_db npm test

cd ../cursos-service
DB_NAME=cursos_test_db npm test
```

**Windows (PowerShell)**

```powershell
cd estudiantes-service
$env:DB_NAME="estudiantes_test_db"; npm test

cd ../cursos-service
$env:DB_NAME="cursos_test_db"; npm test
```

Las pruebas cubren: registrar, listar, consultar, actualizar y eliminar, además de los casos de error (datos incompletos y recurso no encontrado).

## 📡 Endpoints

### Microservicio de Estudiantes (`http://localhost:3001`)

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/v1/estudiantes` | Registrar estudiante |
| GET | `/api/v1/estudiantes` | Listar estudiantes |
| GET | `/api/v1/estudiantes/:id` | Consultar estudiante |
| PUT | `/api/v1/estudiantes/:id` | Actualizar estudiante |
| DELETE | `/api/v1/estudiantes/:id` | Eliminar estudiante |

**Ejemplo – Registrar estudiante**

```bash
curl -X POST http://localhost:3001/api/v1/estudiantes \
  -H "Content-Type: application/json" \
  -d '{
    "codigo": "U2024001",
    "nombres": "Ana",
    "apellidos": "Pérez",
    "correo": "ana@xyz.edu",
    "carrera": "Ingeniería de Sistemas"
  }'
```

**Respuesta (201 Created)**

```json
{
  "id": 1,
  "codigo": "U2024001",
  "nombres": "Ana",
  "apellidos": "Pérez",
  "correo": "ana@xyz.edu",
  "carrera": "Ingeniería de Sistemas"
}
```

### Microservicio de Cursos (`http://localhost:3002`)

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/v1/cursos` | Registrar curso |
| GET | `/api/v1/cursos` | Listar cursos |
| GET | `/api/v1/cursos/:id` | Consultar curso |
| PUT | `/api/v1/cursos/:id` | Actualizar curso |
| DELETE | `/api/v1/cursos/:id` | Eliminar curso |

**Ejemplo – Registrar curso**

```bash
curl -X POST http://localhost:3002/api/v1/cursos \
  -H "Content-Type: application/json" \
  -d '{
    "codigo": "CS101",
    "nombre": "Programación I",
    "creditos": 4,
    "docente": "Dr. Juan Ramírez"
  }'
```

**Respuesta (201 Created)**

```json
{
  "id": 1,
  "codigo": "CS101",
  "nombre": "Programación I",
  "creditos": 4,
  "docente": "Dr. Juan Ramírez"
}
```

### Códigos de respuesta

| Código | Significado |
|---|---|
| 200 | Operación exitosa |
| 201 | Recurso creado |
| 204 | Recurso eliminado |
| 400 | Datos incompletos o inválidos |
| 404 | Recurso no encontrado |
| 409 | Código o correo duplicado |
| 500 | Error interno del servidor |

## 🗄️ Modelo de datos

**estudiantes**

| Campo | Tipo | Restricciones |
|---|---|---|
| id | SERIAL | Clave primaria |
| codigo | VARCHAR(20) | Único, obligatorio |
| nombres | VARCHAR(100) | Obligatorio |
| apellidos | VARCHAR(100) | Obligatorio |
| correo | VARCHAR(150) | Único, obligatorio |
| carrera | VARCHAR(100) | Obligatorio |

**cursos**

| Campo | Tipo | Restricciones |
|---|---|---|
| id | SERIAL | Clave primaria |
| codigo | VARCHAR(20) | Único, obligatorio |
| nombre | VARCHAR(150) | Obligatorio |
| creditos | INT | Obligatorio, mayor que 0 |
| docente | VARCHAR(150) | Obligatorio |

## 🔧 Solución de problemas

| Problema | Solución |
|---|---|
| `password authentication failed` | Revisa `DB_USER` y `DB_PASSWORD` en el `.env`. |
| `database "..." does not exist` | Crea la base de datos (paso 2). |
| `relation "estudiantes" does not exist` | Ejecuta el script `sql/init.sql` (paso 2). |
| `EADDRINUSE` (puerto ocupado) | Cambia `PORT` en el `.env` o cierra el proceso que usa ese puerto. |
| `psql` no se reconoce como comando | Agrega la carpeta `bin` de PostgreSQL al `PATH` del sistema. |
| `Cannot find module` | Ejecuta `npm install` dentro de la carpeta del servicio. |

## 🌿 Control de versiones

El repositorio usa Git con el siguiente flujo:

- `main`: versión estable.
- `develop`: integración de cambios.
- `feature/*`: ramas por funcionalidad (por ejemplo `feature/estudiantes`, `feature/cursos`).

Los commits usan prefijos: `feat:`, `fix:`, `test:`, `docs:`.

## 👤 Autor

**Eli Abiu Condori Quispe**
GitHub: [@Abiu77](https://github.com/Abiu77)

**Curso:** Desarrollo de aplicaciones Web
**Docente:** Christian Alonso Vega Cervantes
**Universidad Continental** – 2026
