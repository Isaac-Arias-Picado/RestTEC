using RestTec.Api.Models;
using RestTec.Api.Repositories;

namespace RestTec.Api.Services;

// Reportes de un restaurante
public class ReportService(IReportRepository reports, IFeedbackRepository feedback)
{
    public Task<IReadOnlyList<DishSales>> TopSoldAsync(int codRestaurante) => reports.TopSoldAsync(codRestaurante);

    public Task<IReadOnlyList<DishProfit>> TopProfitAsync(int codRestaurante) => reports.TopProfitAsync(codRestaurante);

    public Task<IReadOnlyList<ClientOrders>> TopClientsAsync(int codRestaurante) => reports.TopClientsAsync(codRestaurante);

    // La calificacion de un pedido cuenta para cada uno de sus platos
    public async Task<IReadOnlyList<DishRating>> TopRatedAsync(int codRestaurante)
    {
        var stars = await feedback.GetStarsAsync();
        var dishes = await reports.DishesByOrderAsync(codRestaurante);

        return dishes
            .Where(d => stars.ContainsKey(d.NumPedido))
            .GroupBy(d => d.Plato)
            .Select(g => new DishRating(g.Key, Math.Round(g.Average(d => stars[d.NumPedido]), 2), g.Count()))
            .OrderByDescending(d => d.Calificacion)
            .ThenByDescending(d => d.Opiniones)
            .Take(10)
            .ToList();
    }
}
