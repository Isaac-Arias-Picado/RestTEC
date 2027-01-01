namespace RestTec.Api.Models;

public record LoginRequest(string Correo, string Contrasena);

public record LoginResponse(string Token, string Nombre, string Rol, int? CodRestaurante);

public record User(int Codigo, string Nombre, string Apellido1, string Correo, string PasswordHash, string Rol, int? CodRestaurante);

// Una fila de sp_pedidos_activos
public record OrderRow(
    int NumPedido, int NumMesa, DateTime FechaHora, string Estado, int? CodChef, string? Chef,
    int NumLinea, string Plato, int Cantidad, int TiempoEstimado, string EstadoLinea, int SegundosRestantes);

public record OrderLine(int Numero, string Plato, int Cantidad, int TiempoEstimado, string Estado, int SegundosRestantes);

public record Order(int Numero, int Mesa, DateTime FechaHora, string Estado, int? CodChef, string? Chef, IReadOnlyList<OrderLine> Lineas);

public record DishSales(string Nombre, int Unidades);

public record DishProfit(string Nombre, int Unidades, decimal Ganancia);

public record ClientOrders(string Cedula, string Nombre, int Ordenes);

public record DishRating(string Nombre, double Calificacion, int Opiniones);
