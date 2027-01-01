using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using RestTec.Api.Services;

namespace RestTec.Api.Controllers;

// Datos del empleado que vienen en el token
public abstract class RestaurantControllerBase : ControllerBase
{
    protected int EmployeeId => int.Parse(User.FindFirstValue("sub")!);

    protected int? RestaurantId =>
        int.TryParse(User.FindFirstValue(AuthService.RestaurantClaim), out var id) ? id : null;
}
