using Microsoft.AspNetCore.Mvc;
using RestTec.Api.Models;
using RestTec.Api.Services;

namespace RestTec.Api.Controllers;

// Inicio de sesion de los empleados
[ApiController]
[Route("api/auth")]
public class AuthController(AuthService auth) : ControllerBase
{
    [HttpPost("login")]
    public async Task<ActionResult<LoginResponse>> Login(LoginRequest request)
    {
        var response = await auth.LoginAsync(request);
        return response is null ? Unauthorized() : response;
    }
}
