-- RestTEC: reglas que las llaves no garantizan. Se puede ejecutar varias veces.
USE RestTEC;
GO

CREATE OR ALTER TRIGGER tr_pedido_chef ON Pedido AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF UPDATE(cod_chef) AND EXISTS (
        SELECT 1 FROM inserted i JOIN Empleado e ON e.codigo = i.cod_chef
        WHERE e.rol <> 'chef' OR e.cod_restaurante IS NULL OR e.cod_restaurante <> i.cod_restaurante)
        THROW 50001, 'El chef debe tener rol chef y trabajar en el restaurante del pedido.', 1;
END;
GO

CREATE OR ALTER TRIGGER tr_restaurante_gerente ON Restaurante AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (
        SELECT 1 FROM inserted i JOIN Empleado e ON e.codigo = i.cod_gerente
        WHERE e.rol <> 'gerente' OR e.cod_restaurante <> i.codigo)
        THROW 50002, 'El gerente debe tener rol gerente y no trabajar en otro restaurante.', 1;
END;
GO

CREATE OR ALTER TRIGGER tr_factura_pedido ON Factura AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (
        SELECT 1 FROM inserted f JOIN Pedido p ON p.numero = f.num_pedido
        WHERE p.cod_restaurante <> f.cod_restaurante)
        THROW 50003, 'La factura y su pedido deben ser del mismo restaurante.', 1;
END;
GO

CREATE OR ALTER TRIGGER tr_factura_linea ON Factura_Linea AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (
        SELECT 1 FROM inserted fl
        JOIN Factura f ON f.cod_restaurante = fl.cod_restaurante AND f.consecutivo = fl.consecutivo
        WHERE f.num_pedido <> fl.num_pedido)
        THROW 50004, 'La linea debe pertenecer al pedido de la factura.', 1;

    IF EXISTS (
        SELECT 1 FROM Linea_Pedido l
        JOIN Factura_Linea fl ON fl.num_pedido = l.num_pedido AND fl.num_linea = l.numero
        WHERE EXISTS (SELECT 1 FROM inserted i WHERE i.num_pedido = l.num_pedido AND i.num_linea = l.numero)
        GROUP BY l.num_pedido, l.numero, l.cantidad
        HAVING SUM(fl.cantidad) > l.cantidad)
        THROW 50005, 'No se puede facturar mas que la cantidad pedida.', 1;
END;
GO
