using RestTec.Api.Models;
using RestTec.Api.Repositories;

namespace RestTec.Api.Services;

// Pedidos del chef
public class OrderService(IOrderRepository orders)
{
    public async Task<IReadOnlyList<Order>> GetActiveAsync(int codRestaurante)
    {
        var rows = await orders.GetActiveAsync(codRestaurante);
        return rows.GroupBy(r => r.NumPedido).Select(group =>
        {
            var first = group.First();
            var lines = group.Select(r => new OrderLine(
                r.NumLinea, r.Plato, r.Cantidad, r.TiempoEstimado, r.EstadoLinea, r.SegundosRestantes)).ToList();
            return new Order(first.NumPedido, first.NumMesa, first.FechaHora, first.Estado,
                first.CodChef, first.Chef, lines);
        }).ToList();
    }

    public Task<bool> TakeAsync(int numPedido, int codChef) => orders.TakeAsync(numPedido, codChef);

    public Task<bool> CompleteLineAsync(int numPedido, int numLinea, int codChef) =>
        orders.CompleteLineAsync(numPedido, numLinea, codChef);
}
