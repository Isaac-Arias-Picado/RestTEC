using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using RestTec.Api.Models;
using RestTec.Api.Repositories;

namespace RestTec.Api.Services;

// Valida las credenciales y crea el token
public class AuthService(IUserRepository users, SymmetricSecurityKey key)
{
    public const string RestaurantClaim = "restaurante";

    public async Task<LoginResponse?> LoginAsync(LoginRequest request)
    {
        var user = await users.FindByEmailAsync(request.Correo.Trim());
        if (user is null || !BCrypt.Net.BCrypt.Verify(request.Contrasena, user.PasswordHash))
        {
            return null;
        }

        var claims = new List<Claim>
        {
            new(JwtRegisteredClaimNames.Sub, user.Codigo.ToString()),
            new("role", user.Rol),
        };
        if (user.CodRestaurante is int restaurant)
        {
            claims.Add(new Claim(RestaurantClaim, restaurant.ToString()));
        }

        var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddHours(8),
            signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256));

        return new LoginResponse(new JwtSecurityTokenHandler().WriteToken(token),
            $"{user.Nombre} {user.Apellido1}", user.Rol, user.CodRestaurante);
    }
}
