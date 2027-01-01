using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RestTec.Api.Models;
using RestTec.Api.Services;

namespace RestTec.Api.Controllers;

// Reportes del restaurante del gerente
[ApiController]
[Route("api/reportes")]
[Authorize(Roles = "gerente")]
public class ReportsController(ReportService reports) : RestaurantControllerBase
{
    [HttpGet("platos-vendidos")]
    public async Task<ActionResult<IReadOnlyList<DishSales>>> TopSold()
    {
        if (RestaurantId is not int restaurant) return Forbid();
        return Ok(await reports.TopSoldAsync(restaurant));
    }

    [HttpGet("platos-ganancia")]
    public async Task<ActionResult<IReadOnlyList<DishProfit>>> TopProfit()
    {
        if (RestaurantId is not int restaurant) return Forbid();
        return Ok(await reports.TopProfitAsync(restaurant));
    }

    [HttpGet("platos-feedback")]
    public async Task<ActionResult<IReadOnlyList<DishRating>>> TopRated()
    {
        if (RestaurantId is not int restaurant) return Forbid();
        return Ok(await reports.TopRatedAsync(restaurant));
    }

    [HttpGet("clientes-ordenes")]
    public async Task<ActionResult<IReadOnlyList<ClientOrders>>> TopClients()
    {
        if (RestaurantId is not int restaurant) return Forbid();
        return Ok(await reports.TopClientsAsync(restaurant));
    }
}
