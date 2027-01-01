using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RestTec.Api.Models;
using RestTec.Api.Services;

namespace RestTec.Api.Controllers;

// Vista del chef: solo los pedidos de su restaurante
[ApiController]
[Route("api/chef/pedidos")]
[Authorize(Roles = "chef")]
public class ChefController(OrderService orders) : RestaurantControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<Order>>> GetActive()
    {
        if (RestaurantId is not int restaurant) return Forbid();
        return Ok(await orders.GetActiveAsync(restaurant));
    }

    [HttpPost("{numPedido:int}/tomar")]
    public async Task<IActionResult> Take(int numPedido) =>
        await orders.TakeAsync(numPedido, EmployeeId)
            ? NoContent()
            : Conflict(new { mensaje = "El pedido no está disponible." });

    [HttpPost("{numPedido:int}/lineas/{numLinea:int}/completar")]
    public async Task<IActionResult> CompleteLine(int numPedido, int numLinea) =>
        await orders.CompleteLineAsync(numPedido, numLinea, EmployeeId)
            ? NoContent()
            : Conflict(new { mensaje = "El plato no se puede completar." });
}
