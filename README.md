# Plataforma Académica – Universidad Tecnológica XYZ

Backend basado en **microservicios** que expone servicios RESTful para la gestión de **estudiantes** y **cursos**. Cada microservicio es independiente: tiene su propio servidor, su propia base de datos y se puede desplegar por separado.

## Tecnologías

- Node.js y Express.js
- PostgreSQL
- Jest y Supertest (pruebas automatizadas)
- Git y GitHub
- Visual Studio Code

## Arquitectura

```
proyecto-xyz/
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
│   └── src/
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

## Requisitos previos

Instala lo siguiente antes de empezar:

- [Node.js](https://nodejs.org/) v18 o superior
- [PostgreSQL](https://www.postgresql.org/download/) v14 o superior
- [Git](https://git-scm.com/)
- (Opcional) [Postman](https://www.postman.com/) para probar los endpoints

Verifica las versiones:

```bash
node -v
npm -v
psql --version
git --version
```

## Pasos para ejecutar el proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/Abiu77/proyecto-uc-pa3.git
```

### 2. Crear las bases de datos

Abre una terminal y ejecuta (reemplaza `postgres` si usas otro usuario):

```bash
psql -U postgres -c "CREATE DATABASE estudiantes_db;"
psql -U postgres -c "CREATE DATABASE cursos_db;"
```

Crea las tablas en cada base de datos usando el script SQL de cada servicio:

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
DB_PASSWORD=
DB_NAME=estudiantes_db
```

**`cursos-service/.env`**

```env
PORT=3002
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=
DB_NAME=cursos_db
```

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

## Endpoints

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

## Modelo de datos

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


## Autor

- Eli Abiu Condori Quispe

**Curso:** *Desarrollo de aplicaciones Web* · **Docente:** *CHRISTIAN ALONSO VEGA CERVANTES*
**Universidad Continental** – 2026