using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using MongoDB.Driver;
using RestTec.Api.Repositories;
using RestTec.Api.Services;

var builder = WebApplication.CreateBuilder(args);
var config = builder.Configuration;

// Sin clave configurada se usa una al azar: las sesiones vencen al reiniciar
var secret = config["Jwt:Key"];
var key = new SymmetricSecurityKey(string.IsNullOrEmpty(secret)
    ? RandomNumberGenerator.GetBytes(32)
    : Encoding.UTF8.GetBytes(secret));

builder.Services.AddControllers();
builder.Services.AddProblemDetails();
builder.Services.AddCors(options => options.AddDefaultPolicy(policy => policy
    .WithOrigins(config.GetSection("Cors:Origins").Get<string[]>() ?? [])
    .AllowAnyHeader()
    .AllowAnyMethod()));

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(options =>
{
    options.MapInboundClaims = false;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = false,
        ValidateAudience = false,
        IssuerSigningKey = key,
        RoleClaimType = "role",
    };
});
builder.Services.AddAuthorization();

builder.Services.AddSingleton(key);
builder.Services.AddSingleton<SqlDatabase>();
builder.Services.AddSingleton(new MongoClient(config.GetConnectionString("MongoDb")).GetDatabase("resttec"));
builder.Services.AddScoped<IUserRepository, SqlUserRepository>();
builder.Services.AddScoped<IOrderRepository, SqlOrderRepository>();
builder.Services.AddScoped<IReportRepository, SqlReportRepository>();
builder.Services.AddScoped<IFeedbackRepository, MongoFeedbackRepository>();
builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<OrderService>();
builder.Services.AddScoped<ReportService>();

var app = builder.Build();

app.UseExceptionHandler();
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();