CREATE TABLE estudiantes (
  id SERIAL PRIMARY KEY,
  codigo VARCHAR(20) UNIQUE NOT NULL,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  correo VARCHAR(150) UNIQUE NOT NULL,
  carrera VARCHAR(100) NOT NULL
);

-- En cursos-service:
CREATE TABLE cursos (
  id SERIAL PRIMARY KEY,
  codigo VARCHAR(20) UNIQUE NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  creditos INT NOT NULL CHECK (creditos > 0),
  docente VARCHAR(150) NOT NULL
);