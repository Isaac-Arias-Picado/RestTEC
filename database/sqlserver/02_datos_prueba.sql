-- RestTEC: datos de prueba. Ejecutar una sola vez, sobre el esquema vacio.
USE RestTEC;
GO
SET NOCOUNT ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;

-- Empleados (primero sin restaurante)
SET IDENTITY_INSERT Empleado ON;
INSERT INTO Empleado (codigo, nombre, apellido1, apellido2, correo, contrasena, rol, fecha_nacimiento, salario, provincia, canton, distrito) VALUES
(1,  N'Laura', N'Vargas',    N'Mora',   N'admin@resttec.test',           '$2b$11$mFnUezrvImbkVN3W6it0d.3SCdKdP1U.l.XJ9O8itfOSBkOyO1m6G', 'admin',   '1988-03-14', 1500000, N'San José', N'Montes de Oca', N'San Pedro'),
(2,  N'Carlos', N'Jiménez',  N'Rojas',  N'gerente@resttec.test',         '$2b$11$wHWvFKnHnR5Z08.UapfQxej52EV6yP8XqkrwiHBp7LppvR4D9LO3y', 'gerente', '1985-07-22', 1100000, N'Cartago',  N'Cartago',       N'Occidental'),
(3,  N'Ana', N'Solano',      N'Quirós', N'chef@resttec.test',            '$2b$11$erkMLM5.1Vp41j05pk1xDeP7VfMljetH7K/OyY1.adWf1iHJmG.Ha', 'chef',    '1992-11-05',  750000, N'Cartago',  N'Paraíso',       N'Paraíso'),
(4,  N'Diego', N'Castro',    N'Alfaro', N'diego.castro@resttec.test',    '$2b$11$95YWTDMmVydqOo3u9d1BL.81YYfjnL3JpKt6cPM76rnR52Nib82/a', 'gerente', '1990-01-30', 1100000, N'San José', N'Escazú',        N'Escazú'),
(5,  N'Sofía', N'Méndez',    N'Araya',  N'sofia.mendez@resttec.test',    '$2b$11$uymc9mGszbUr9hlUC9LZlutz6eb/s6nvQ1CkBCURvHVkma2.096QO', 'chef',    '1995-09-18',  750000, N'Heredia',  N'Heredia',       N'Mercedes'),
(6,  N'Marta', N'Rodríguez', N'Salas',  N'marta.rodriguez@resttec.test', '$2b$11$uepgsNEzoDc2.0hO77PwD.l57CdA0cW.iDHR3h9fmED/C8nMYD5tq', 'gerente', '1983-05-09', 1100000, N'Alajuela', N'San Carlos',    N'Florencia'),
(7,  N'Luis', N'Hernández',  N'Campos', N'luis.hernandez@resttec.test',  '$2b$11$94lkWqjGNpqEpmEcHMUca.kSG3YjLTcKmfNIqeoYAi69V8KltJ/NS', 'chef',    '1998-12-01',  750000, N'Alajuela', N'San Carlos',    N'Quesada'),
(8,  N'Elena', N'Chaves',    N'Brenes', N'elena.chaves@resttec.test',    '$2b$11$hoLn79PcLzsAZ.v2qSnwhOy9ycrTPlK/ZQah/CQJvqbw37WTQqiPO', 'gerente', '1991-04-27', 1100000, N'Cartago',  N'La Unión',      N'Tres Ríos'),
(9,  N'Pablo', N'Núñez',     N'Soto',   N'pablo.nunez@resttec.test',     '$2b$11$TnmUI6EgVaeU5R2WreGtA.H9nildSM1cBIluZfuaJ9M0n79EzeF0i', 'chef',    '1999-08-16',  750000, N'San José', N'Desamparados',  N'San Miguel'),
(10, N'Mario', N'Quesada',   N'Vega',   N'chef2@resttec.test',           '$2b$11$erkMLM5.1Vp41j05pk1xDeP7VfMljetH7K/OyY1.adWf1iHJmG.Ha', 'chef',    '1996-02-10',  750000, N'Cartago',  N'Cartago',       N'Oriental');
SET IDENTITY_INSERT Empleado OFF;

INSERT INTO Empleado_Telefono (cod_empleado, telefono) VALUES
(1, '8800-0001'), (2, '8800-0002'), (3, '8800-0003'), (3, '2550-0103'), (4, '8800-0004'), (5, '8800-0005'),
(6, '8800-0006'), (7, '8800-0007'), (8, '8800-0008'), (9, '8800-0009'), (10, '8800-0010');

SET IDENTITY_INSERT Restaurante ON;
INSERT INTO Restaurante (codigo, nombre, capacidad, provincia, canton, distrito, cod_gerente) VALUES
(1, N'RestTEC Cartago',    28, N'Cartago',  N'Cartago',    N'Oriental', 2),
(2, N'RestTEC San José',   20, N'San José', N'San José',   N'Carmen',   4),
(3, N'RestTEC San Carlos', 16, N'Alajuela', N'San Carlos', N'Quesada',  6);
SET IDENTITY_INSERT Restaurante OFF;

UPDATE Empleado SET cod_restaurante = 1 WHERE codigo IN (2, 3, 10);
UPDATE Empleado SET cod_restaurante = 2 WHERE codigo IN (4, 5);
UPDATE Empleado SET cod_restaurante = 3 WHERE codigo IN (6, 7);

INSERT INTO Restaurante_Telefono (cod_restaurante, telefono) VALUES
(1, '2550-0001'), (1, '2550-0002'), (2, '2220-0001'), (3, '2460-0001');

INSERT INTO Mesa (cod_restaurante, numero, capacidad, hora_inicio, hora_fin) VALUES
(1, 1, 2, '11:00', '21:00'), (1, 2, 2, '11:00', '21:00'), (1, 3, 4, '11:00', '21:00'), (1, 4, 4, '11:00', '15:00'),
(1, 5, 4, '11:00', '21:00'), (1, 6, 6, '17:00', '21:00'), (1, 7, 6, '11:00', '21:00'),
(2, 1, 4, '10:00', '22:00'), (2, 2, 4, '10:00', '22:00'), (2, 3, 6, '10:00', '16:00'), (2, 4, 6, '10:00', '22:00'),
(3, 1, 4, '07:00', '19:00'), (3, 2, 4, '07:00', '19:00'), (3, 3, 8, '11:00', '19:00');

-- Clientes
;WITH n AS (SELECT value AS i FROM (VALUES (1),(2),(3),(4),(5),(6),(7),(8),(9),(10),(11),(12)) v(value))
INSERT INTO Cliente (cedula, nombre, apellido1, apellido2, correo, contrasena, fecha_nacimiento, provincia, canton, distrito)
SELECT CONCAT('1-1001-', RIGHT(CONCAT('0000', i), 4)),
       N'Cliente', N'Prueba', RIGHT(CONCAT('00', i), 2),
       CONCAT(N'cliente', i, N'@resttec.test'),
       '$2b$11$G19/p8yymdDYg1lQbah3ROHuJN6qoSoBwD/J00NYNOYgfLxKPvy.2',
       DATEADD(MONTH, i * 7, '1990-01-01'),
       N'Cartago', N'Cartago', N'Oriental'
FROM n;

INSERT INTO Cliente_Telefono (cedula, telefono)
SELECT cedula, CONCAT('8700-', RIGHT(cedula, 4)) FROM Cliente;

-- Platos. Del 1 al 6 son los predeterminados del enunciado.
SET IDENTITY_INSERT Plato ON;
INSERT INTO Plato (codigo, nombre, descripcion, calorias, tiempo_base, es_predeterminado) VALUES
(1,  N'Arroz con Pollo',     N'Arroz con pollo, acompañado de ensalada rusa y papas tostadas y frijoles molidos, con té frío.', 850, 20, 1),
(2,  N'Sopa de albóndigas',  N'Albóndigas de carne con fideos y té frío.', 520, 20, 1),
(3,  N'Gallo pinto',         N'Arroz y frijoles sofritos con cebolla, chile dulce, cilantro y salsa Lizano con huevo, natilla, queso fresco y plátano maduro y café.', 700, 10, 1),
(4,  N'Casado',              N'Arroz blanco, frijoles, ensalada, plátano maduro frito, picadillo y proteína a elegir (pollo, res, cerdo o pescado) y té frío.', 900, 15, 1),
(5,  N'Olla de carne',       N'Caldo casero con res, yuca, chayote, elote, zanahoria, papa y plátano verde y té frío.', 650, 25, 1),
(6,  N'Sopa de Mondongo',    N'Mondongo, verduras y tubérculos con té frío.', 600, 20, 1),
(7,  N'Ensalada César',      N'Lechuga romana, pollo, queso parmesano y crutones.', 420, 10, 0),
(8,  N'Tres leches',         N'Queque bañado en tres leches.', 380, 5, 0),
(9,  N'Café chorreado',      N'Café de Costa Rica chorreado al momento.', 5, 5, 0),
(10, N'Ceviche',             N'Ceviche de pescado con limón, cebolla y culantro.', 250, 10, 0),
(11, N'Empanada de queso',   N'Empanada de maíz rellena de queso.', 320, 8, 0),
(12, N'Cerveza artesanal',   N'Cerveza artesanal de barril.', 210, 2, 0);
SET IDENTITY_INSERT Plato OFF;

INSERT INTO Plato_Categoria (cod_plato, categoria) VALUES
(1, N'almuerzos'), (1, N'cenas'), (2, N'almuerzos'), (2, N'cenas'), (3, N'desayunos'), (4, N'almuerzos'), (4, N'cenas'),
(5, N'almuerzos'), (6, N'almuerzos'), (7, N'ensaladas'), (8, N'postres'), (9, N'café'), (10, N'aperitivos'),
(11, N'desayunos'), (11, N'panadería'), (12, N'cerveza');

CREATE TABLE #ing (cod_plato INT, nombre NVARCHAR(50) COLLATE DATABASE_DEFAULT);
INSERT INTO #ing (cod_plato, nombre) VALUES
(1, N'arroz'), (1, N'pollo'), (1, N'ensalada rusa'), (1, N'papas tostadas'), (1, N'frijoles'), (1, N'té frío'),
(2, N'carne molida'), (2, N'fideos'), (2, N'té frío'),
(3, N'arroz'), (3, N'frijoles'), (3, N'cebolla'), (3, N'chile dulce'), (3, N'cilantro'), (3, N'salsa Lizano'), (3, N'huevo'), (3, N'natilla'), (3, N'queso fresco'), (3, N'plátano maduro'), (3, N'café'),
(4, N'arroz'), (4, N'frijoles'), (4, N'lechuga'), (4, N'plátano maduro'), (4, N'picadillo'), (4, N'pollo'), (4, N'té frío'),
(5, N'carne de res'), (5, N'yuca'), (5, N'chayote'), (5, N'elote'), (5, N'zanahoria'), (5, N'papa'), (5, N'plátano verde'), (5, N'té frío'),
(6, N'mondongo'), (6, N'zanahoria'), (6, N'papa'), (6, N'yuca'), (6, N'té frío'),
(7, N'lechuga'), (7, N'pollo'), (7, N'queso parmesano'), (7, N'crutones'),
(8, N'queque'), (8, N'leche'),
(9, N'café'),
(10, N'pescado'), (10, N'limón'), (10, N'cebolla'), (10, N'cilantro'),
(11, N'masa de maíz'), (11, N'queso fresco'),
(12, N'cerveza');

INSERT INTO Ingrediente (nombre) SELECT DISTINCT nombre FROM #ing;
INSERT INTO Plato_Ingrediente (cod_plato, cod_ingrediente)
SELECT t.cod_plato, i.codigo FROM #ing t JOIN Ingrediente i ON i.nombre = t.nombre;
DROP TABLE #ing;

-- Menu: los 12 platos en los tres restaurantes, con 100 colones mas por restaurante
INSERT INTO Menu (cod_restaurante, cod_plato, costo, precio)
SELECT r.codigo, p.cod, p.costo, p.precio + (r.codigo - 1) * 100
FROM Restaurante r
CROSS JOIN (VALUES
    (1, 1800, 3900), (2, 1700, 3600), (3, 1200, 2800), (4, 2100, 4200), (5, 2600, 5200), (6, 2400, 4800),
    (7, 1500, 3800), (8, 700, 2000), (9, 350, 1200), (10, 1900, 4500), (11, 500, 1300), (12, 1100, 2500)
) p(cod, costo, precio);

-- Historial: 120 pedidos entregados en los ultimos 30 dias
DECLARE @i INT = 1, @rest INT, @mesa INT, @chef INT, @fecha DATETIME2(0), @pedido INT;
WHILE @i <= 120
BEGIN
    SET @rest = 1 + (@i / 12) % 3;
    SET @mesa = 1 + @i % 3;
    SET @chef = CASE @rest WHEN 1 THEN 3 WHEN 2 THEN 5 ELSE 7 END;
    SET @fecha = DATEADD(HOUR, 12 + @i % 7, CAST(DATEADD(DAY, -(1 + @i % 30), CAST(GETDATE() AS DATE)) AS DATETIME2(0)));

    INSERT INTO Pedido (fecha_hora, inicio_reserva, fin_reserva, comensales, estado, cedula_cliente, cod_restaurante, num_mesa, cod_chef)
    VALUES (@fecha, @fecha, DATEADD(MINUTE, 90, @fecha), 2, 'entregado',
            CONCAT('1-1001-', RIGHT(CONCAT('0000', 1 + (@i % 17) % 12), 4)), @rest, @mesa, @chef);
    SET @pedido = SCOPE_IDENTITY();

    INSERT INTO Linea_Pedido (num_pedido, numero, cod_plato, cantidad, precio_unitario, costo_unitario, tiempo_estimado, estado)
    SELECT @pedido, l.numero, m.cod_plato, l.cantidad, m.precio, m.costo, p.tiempo_base, 'completado'
    FROM (VALUES (1, 1 + @i % 12, 1 + @i % 3), (2, 1 + (@i * 5 + 3) % 12, 1)) l(numero, cod_plato, cantidad)
    JOIN Menu m ON m.cod_restaurante = @rest AND m.cod_plato = l.cod_plato
    JOIN Plato p ON p.codigo = l.cod_plato;

    SET @i += 1;
END;

INSERT INTO Factura (cod_restaurante, consecutivo, fecha_hora, num_pedido)
SELECT cod_restaurante, ROW_NUMBER() OVER (PARTITION BY cod_restaurante ORDER BY fecha_hora, numero),
       DATEADD(MINUTE, 60, fecha_hora), numero
FROM Pedido;

INSERT INTO Factura_Linea (cod_restaurante, consecutivo, num_pedido, num_linea, cantidad)
SELECT f.cod_restaurante, f.consecutivo, l.num_pedido, l.numero, l.cantidad
FROM Factura f JOIN Linea_Pedido l ON l.num_pedido = f.num_pedido;

-- Pedidos activos de RestTEC Cartago, los mismos de la web
DECLARE @activos TABLE (ref INT, mesa INT, chef INT, minutos INT, cliente INT);
INSERT INTO @activos VALUES (101, 1, 3, 11, 1), (102, 5, 10, 28, 2), (104, 3, NULL, 6, 3), (105, 7, NULL, 2, 4);

DECLARE @lineas TABLE (ref INT, numero INT, cod_plato INT, cantidad INT);
INSERT INTO @lineas VALUES (101, 1, 4, 2), (101, 2, 3, 1), (102, 1, 5, 1), (104, 1, 1, 3), (105, 1, 6, 1), (105, 2, 4, 1);

DECLARE @ref INT = (SELECT MIN(ref) FROM @activos);
WHILE @ref IS NOT NULL
BEGIN
    INSERT INTO Pedido (fecha_hora, inicio_reserva, fin_reserva, comensales, estado, cedula_cliente, cod_restaurante, num_mesa, cod_chef)
    SELECT DATEADD(MINUTE, -minutos, SYSDATETIME()), DATEADD(MINUTE, -minutos, SYSDATETIME()), DATEADD(MINUTE, 90 - minutos, SYSDATETIME()),
           2, CASE WHEN chef IS NULL THEN 'pendiente' ELSE 'en_preparacion' END,
           CONCAT('1-1001-', RIGHT(CONCAT('0000', cliente), 4)), 1, mesa, chef
    FROM @activos WHERE ref = @ref;
    SET @pedido = SCOPE_IDENTITY();

    INSERT INTO Linea_Pedido (num_pedido, numero, cod_plato, cantidad, precio_unitario, costo_unitario, tiempo_estimado)
    SELECT @pedido, l.numero, l.cod_plato, l.cantidad, m.precio, m.costo, p.tiempo_base
    FROM @lineas l
    JOIN Menu m ON m.cod_restaurante = 1 AND m.cod_plato = l.cod_plato
    JOIN Plato p ON p.codigo = l.cod_plato
    WHERE l.ref = @ref;

    SET @ref = (SELECT MIN(ref) FROM @activos WHERE ref > @ref);
END;

COMMIT TRANSACTION;
GO
