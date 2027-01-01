-- RestTEC: procedimientos de login, chef y reportes. Se puede ejecutar varias veces.
USE RestTEC;
GO

CREATE OR ALTER PROCEDURE sp_usuario_por_correo @correo NVARCHAR(100)
AS
    SELECT codigo, nombre, apellido1, correo, contrasena, rol, cod_restaurante
    FROM Empleado WHERE correo = @correo;
GO

-- Pedidos activos de un restaurante, una fila por linea
CREATE OR ALTER PROCEDURE sp_pedidos_activos @cod_restaurante INT
AS
    SELECT p.numero AS num_pedido, p.num_mesa, p.fecha_hora, p.estado, p.cod_chef,
           CONCAT(e.nombre, N' ', e.apellido1) AS chef,
           l.numero AS num_linea, pl.nombre AS plato, l.cantidad, l.tiempo_estimado,
           l.estado AS estado_linea,
           l.tiempo_estimado * 60 - DATEDIFF(SECOND, p.fecha_hora, SYSDATETIME()) AS segundos_restantes
    FROM Pedido p
    JOIN Linea_Pedido l ON l.num_pedido = p.numero
    JOIN Plato pl ON pl.codigo = l.cod_plato
    LEFT JOIN Empleado e ON e.codigo = p.cod_chef
    WHERE p.cod_restaurante = @cod_restaurante AND p.estado IN ('pendiente', 'en_preparacion')
    ORDER BY p.fecha_hora, p.numero, l.numero;
GO

-- Devuelve 1 si el chef tomo el pedido, 0 si no estaba disponible
CREATE OR ALTER PROCEDURE sp_tomar_pedido @num_pedido INT, @cod_chef INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE p SET cod_chef = e.codigo, estado = 'en_preparacion'
    FROM Pedido p
    JOIN Empleado e ON e.codigo = @cod_chef AND e.rol = 'chef' AND e.cod_restaurante = p.cod_restaurante
    WHERE p.numero = @num_pedido AND p.cod_chef IS NULL AND p.estado = 'pendiente';
    SELECT @@ROWCOUNT AS afectadas;
END;
GO

-- Confirma un plato. Si era el ultimo, el pedido queda completado.
CREATE OR ALTER PROCEDURE sp_completar_linea @num_pedido INT, @num_linea INT, @cod_chef INT
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;
    DECLARE @afectadas INT;

    BEGIN TRANSACTION;

    -- Bloquea el pedido para que dos confirmaciones no se crucen
    IF EXISTS (SELECT 1 FROM Pedido WITH (UPDLOCK, HOLDLOCK)
               WHERE numero = @num_pedido AND cod_chef = @cod_chef AND estado = 'en_preparacion')
        UPDATE Linea_Pedido SET estado = 'completado'
        WHERE num_pedido = @num_pedido AND numero = @num_linea AND estado = 'pendiente';
    SET @afectadas = @@ROWCOUNT;

    IF @afectadas = 1 AND NOT EXISTS (SELECT 1 FROM Linea_Pedido
                                      WHERE num_pedido = @num_pedido AND estado = 'pendiente')
        UPDATE Pedido SET estado = 'completado' WHERE numero = @num_pedido;

    COMMIT TRANSACTION;
    SELECT @afectadas AS afectadas;
END;
GO

-- Reportes. Con @cod_restaurante en NULL suman todos los restaurantes.
CREATE OR ALTER PROCEDURE sp_top_platos_vendidos @cod_restaurante INT = NULL
AS
    SELECT TOP 10 p.nombre, SUM(fl.cantidad) AS unidades
    FROM Factura_Linea fl
    JOIN Linea_Pedido l ON l.num_pedido = fl.num_pedido AND l.numero = fl.num_linea
    JOIN Plato p ON p.codigo = l.cod_plato
    WHERE @cod_restaurante IS NULL OR fl.cod_restaurante = @cod_restaurante
    GROUP BY p.codigo, p.nombre
    ORDER BY unidades DESC, p.nombre;
GO

CREATE OR ALTER PROCEDURE sp_top_platos_ganancia @cod_restaurante INT = NULL
AS
    SELECT TOP 10 p.nombre, SUM(fl.cantidad) AS unidades,
           SUM(fl.cantidad * (l.precio_unitario - l.costo_unitario)) AS ganancia
    FROM Factura_Linea fl
    JOIN Linea_Pedido l ON l.num_pedido = fl.num_pedido AND l.numero = fl.num_linea
    JOIN Plato p ON p.codigo = l.cod_plato
    WHERE @cod_restaurante IS NULL OR fl.cod_restaurante = @cod_restaurante
    GROUP BY p.codigo, p.nombre
    ORDER BY ganancia DESC, p.nombre;
GO

CREATE OR ALTER PROCEDURE sp_top_clientes @cod_restaurante INT = NULL
AS
    SELECT TOP 10 c.cedula, CONCAT(c.nombre, N' ', c.apellido1, N' ', c.apellido2) AS nombre,
           COUNT(*) AS ordenes
    FROM Pedido p
    JOIN Cliente c ON c.cedula = p.cedula_cliente
    WHERE @cod_restaurante IS NULL OR p.cod_restaurante = @cod_restaurante
    GROUP BY c.cedula, c.nombre, c.apellido1, c.apellido2
    ORDER BY ordenes DESC, c.cedula;
GO

-- Platos de cada pedido, para cruzar con el feedback de MongoDB
CREATE OR ALTER PROCEDURE sp_platos_por_pedido @cod_restaurante INT = NULL
AS
    SELECT DISTINCT l.num_pedido, p.nombre
    FROM Linea_Pedido l
    JOIN Pedido pe ON pe.numero = l.num_pedido
    JOIN Plato p ON p.codigo = l.cod_plato
    WHERE @cod_restaurante IS NULL OR pe.cod_restaurante = @cod_restaurante;
GO
