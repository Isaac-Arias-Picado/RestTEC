using RestTec.Api.Models;

namespace RestTec.Api.Repositories;

public interface IUserRepository
{
    Task<User?> FindByEmailAsync(string correo);
}

public interface IOrderRepository
{
    Task<IReadOnlyList<OrderRow>> GetActiveAsync(int codRestaurante);
    Task<bool> TakeAsync(int numPedido, int codChef);
    Task<bool> CompleteLineAsync(int numPedido, int numLinea, int codChef);
}

public interface IReportRepository
{
    Task<IReadOnlyList<DishSales>> TopSoldAsync(int codRestaurante);
    Task<IReadOnlyList<DishProfit>> TopProfitAsync(int codRestaurante);
    Task<IReadOnlyList<ClientOrders>> TopClientsAsync(int codRestaurante);
    Task<IReadOnlyList<(int NumPedido, string Plato)>> DishesByOrderAsync(int codRestaurante);
}

public interface IFeedbackRepository
{
    // Estrellas por numero de pedido
    Task<IReadOnlyDictionary<int, int>> GetStarsAsync();
}
