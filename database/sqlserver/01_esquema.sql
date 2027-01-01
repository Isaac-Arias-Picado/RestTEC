-- RestTEC: esquema para SQL Server
IF DB_ID('RestTEC') IS NULL
    CREATE DATABASE RestTEC COLLATE Modern_Spanish_CI_AS;
GO
USE RestTEC;
GO
SET XACT_ABORT ON;
BEGIN TRANSACTION;

CREATE TABLE Empleado (
    codigo           INT IDENTITY(1,1) PRIMARY KEY,
    nombre           NVARCHAR(50)  NOT NULL,
    apellido1        NVARCHAR(50)  NOT NULL,
    apellido2        NVARCHAR(50)  NULL,
    correo           NVARCHAR(100) NOT NULL UNIQUE,
    contrasena       VARCHAR(100)  NOT NULL,
    rol              VARCHAR(10)   NOT NULL CHECK (rol IN ('admin', 'gerente', 'chef')),
    fecha_nacimiento DATE          NOT NULL,
    salario          DECIMAL(12,2) NOT NULL CHECK (salario > 0),
    provincia        NVARCHAR(30)  NOT NULL,
    canton           NVARCHAR(50)  NOT NULL,
    distrito         NVARCHAR(50)  NOT NULL,
    cod_restaurante  INT           NULL
);

CREATE TABLE Empleado_Telefono (
    cod_empleado INT         NOT NULL REFERENCES Empleado (codigo) ON DELETE CASCADE,
    telefono     VARCHAR(20) NOT NULL,
    PRIMARY KEY (cod_empleado, telefono)
);

CREATE TABLE Restaurante (
    codigo      INT IDENTITY(1,1) PRIMARY KEY,
    nombre      NVARCHAR(100) NOT NULL,
    capacidad   INT           NOT NULL CHECK (capacidad > 0),
    provincia   NVARCHAR(30)  NOT NULL,
    canton      NVARCHAR(50)  NOT NULL,
    distrito    NVARCHAR(50)  NOT NULL,
    cod_gerente INT           NOT NULL UNIQUE REFERENCES Empleado (codigo)
);

-- Llave circular: se agrega cuando existen las dos tablas
ALTER TABLE Empleado
    ADD CONSTRAINT FK_Empleado_Restaurante
    FOREIGN KEY (cod_restaurante) REFERENCES Restaurante (codigo);

CREATE TABLE Restaurante_Telefono (
    cod_restaurante INT         NOT NULL REFERENCES Restaurante (codigo) ON DELETE CASCADE,
    telefono        VARCHAR(20) NOT NULL,
    PRIMARY KEY (cod_restaurante, telefono)
);

CREATE TABLE Mesa (
    cod_restaurante INT     NOT NULL REFERENCES Restaurante (codigo) ON DELETE CASCADE,
    numero          INT     NOT NULL CHECK (numero > 0),
    capacidad       INT     NOT NULL CHECK (capacidad > 0),
    hora_inicio     TIME(0) NOT NULL,
    hora_fin        TIME(0) NOT NULL,
    PRIMARY KEY (cod_restaurante, numero),
    CHECK (hora_fin > hora_inicio)
);

CREATE TABLE Cliente (
    cedula           VARCHAR(20)   PRIMARY KEY,
    nombre           NVARCHAR(50)  NOT NULL,
    apellido1        NVARCHAR(50)  NOT NULL,
    apellido2        NVARCHAR(50)  NULL,
    correo           NVARCHAR(100) NOT NULL UNIQUE,
    contrasena       VARCHAR(100)  NOT NULL,
    fecha_nacimiento DATE          NOT NULL,
    provincia        NVARCHAR(30)  NOT NULL,
    canton           NVARCHAR(50)  NOT NULL,
    distrito         NVARCHAR(50)  NOT NULL
);

CREATE TABLE Cliente_Telefono (
    cedula   VARCHAR(20) NOT NULL REFERENCES Cliente (cedula) ON DELETE CASCADE,
    telefono VARCHAR(20) NOT NULL,
    PRIMARY KEY (cedula, telefono)
);

CREATE TABLE Plato (
    codigo            INT IDENTITY(1,1) PRIMARY KEY,
    nombre            NVARCHAR(100) NOT NULL UNIQUE,
    descripcion       NVARCHAR(300) NOT NULL,
    calorias          INT           NOT NULL CHECK (calorias >= 0),
    tiempo_base       INT           NOT NULL CHECK (tiempo_base > 0),  -- minutos
    es_predeterminado BIT           NOT NULL DEFAULT 0
);

CREATE TABLE Plato_Categoria (
    cod_plato INT          NOT NULL REFERENCES Plato (codigo) ON DELETE CASCADE,
    categoria NVARCHAR(20) NOT NULL CHECK (categoria IN (
        N'desayunos', N'almuerzos', N'cenas', N'ensaladas', N'postres', N'café',
        N'cerveza', N'vino', N'licor', N'panadería', N'aperitivos')),
    PRIMARY KEY (cod_plato, categoria)
);

CREATE TABLE Ingrediente (
    codigo INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Plato_Ingrediente (
    cod_plato       INT NOT NULL REFERENCES Plato (codigo) ON DELETE CASCADE,
    cod_ingrediente INT NOT NULL REFERENCES Ingrediente (codigo),
    PRIMARY KEY (cod_plato, cod_ingrediente)
);

CREATE TABLE Menu (
    cod_restaurante INT           NOT NULL REFERENCES Restaurante (codigo) ON DELETE CASCADE,
    cod_plato       INT           NOT NULL REFERENCES Plato (codigo),
    costo           DECIMAL(10,2) NOT NULL CHECK (costo >= 0),
    precio          DECIMAL(10,2) NOT NULL CHECK (precio > 0),
    disponible      BIT           NOT NULL DEFAULT 1,
    PRIMARY KEY (cod_restaurante, cod_plato)
);

CREATE TABLE Pedido (
    numero          INT IDENTITY(1,1) PRIMARY KEY,
    fecha_hora      DATETIME2(0) NOT NULL DEFAULT SYSDATETIME(),
    inicio_reserva  DATETIME2(0) NOT NULL,
    fin_reserva     DATETIME2(0) NOT NULL,
    comensales      INT          NOT NULL CHECK (comensales > 0),
    estado          VARCHAR(15)  NOT NULL DEFAULT 'pendiente'
                    CHECK (estado IN ('pendiente', 'en_preparacion', 'completado', 'entregado')),
    cedula_cliente  VARCHAR(20)  NOT NULL REFERENCES Cliente (cedula),
    cod_restaurante INT          NOT NULL REFERENCES Restaurante (codigo),
    num_mesa        INT          NOT NULL,
    cod_chef        INT          NULL REFERENCES Empleado (codigo),
    FOREIGN KEY (cod_restaurante, num_mesa) REFERENCES Mesa (cod_restaurante, numero),
    CHECK (fin_reserva > inicio_reserva)
);

CREATE TABLE Linea_Pedido (
    num_pedido      INT           NOT NULL REFERENCES Pedido (numero) ON DELETE CASCADE,
    numero          INT           NOT NULL CHECK (numero > 0),
    cod_plato       INT           NOT NULL REFERENCES Plato (codigo),
    cantidad        INT           NOT NULL CHECK (cantidad > 0),
    precio_unitario DECIMAL(10,2) NOT NULL CHECK (precio_unitario > 0),
    costo_unitario  DECIMAL(10,2) NOT NULL CHECK (costo_unitario >= 0),
    tiempo_estimado INT           NOT NULL CHECK (tiempo_estimado > 0),  -- minutos
    estado          VARCHAR(15)   NOT NULL DEFAULT 'pendiente'
                    CHECK (estado IN ('pendiente', 'completado')),
    PRIMARY KEY (num_pedido, numero)
);

CREATE TABLE Factura (
    cod_restaurante INT          NOT NULL REFERENCES Restaurante (codigo),
    consecutivo     INT          NOT NULL CHECK (consecutivo > 0),
    fecha_hora      DATETIME2(0) NOT NULL DEFAULT SYSDATETIME(),
    num_pedido      INT          NOT NULL REFERENCES Pedido (numero),
    PRIMARY KEY (cod_restaurante, consecutivo)
);

CREATE TABLE Factura_Linea (
    cod_restaurante INT NOT NULL,
    consecutivo     INT NOT NULL,
    num_pedido      INT NOT NULL,
    num_linea       INT NOT NULL,
    cantidad        INT NOT NULL CHECK (cantidad > 0),
    PRIMARY KEY (cod_restaurante, consecutivo, num_pedido, num_linea),
    FOREIGN KEY (cod_restaurante, consecutivo)
        REFERENCES Factura (cod_restaurante, consecutivo) ON DELETE CASCADE,
    FOREIGN KEY (num_pedido, num_linea) REFERENCES Linea_Pedido (num_pedido, numero)
);

COMMIT TRANSACTION;
GO
