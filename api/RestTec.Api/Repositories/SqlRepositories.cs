using System.Data;
using Microsoft.Data.SqlClient;
using RestTec.Api.Models;

namespace RestTec.Api.Repositories;

// Ejecuta procedimientos almacenados
public class SqlDatabase(IConfiguration config)
{
    private readonly string _connectionString = config.GetConnectionString("SqlServer")
        ?? throw new InvalidOperationException("Falta la cadena de conexión SqlServer.");

    public async Task<List<T>> QueryAsync<T>(string procedure, Func<SqlDataReader, T> map, params SqlParameter[] parameters)
    {
        await using var connection = new SqlConnection(_connectionString);
        await using var command = new SqlCommand(procedure, connection) { CommandType = CommandType.StoredProcedure };
        command.Parameters.AddRange(parameters);
        await connection.OpenAsync();

        await using var reader = await command.ExecuteReaderAsync();
        var result = new List<T>();
        while (await reader.ReadAsync())
        {
            result.Add(map(reader));
        }
        return result;
    }
}

public class SqlUserRepository(SqlDatabase db) : IUserRepository
{
    public async Task<User?> FindByEmailAsync(string correo)
    {
        var users = await db.QueryAsync(
            "sp_usuario_por_correo",
            r => new User(r.GetInt32(0), r.GetString(1), r.GetString(2), r.GetString(3), r.GetString(4),
                r.GetString(5), r.IsDBNull(6) ? null : r.GetInt32(6)),
            new SqlParameter("@correo", SqlDbType.NVarChar, 100) { Value = correo });
        return users.SingleOrDefault();
    }
}

public class SqlOrderRepository(SqlDatabase db) : IOrderRepository
{
    public async Task<IReadOnlyList<OrderRow>> GetActiveAsync(int codRestaurante) =>
        await db.QueryAsync(
            "sp_pedidos_activos",
            r => new OrderRow(
                r.GetInt32(0), r.GetInt32(1), r.GetDateTime(2), r.GetString(3),
                r.IsDBNull(4) ? null : r.GetInt32(4),
                r.IsDBNull(4) ? null : r.GetString(5),
                r.GetInt32(6), r.GetString(7), r.GetInt32(8), r.GetInt32(9), r.GetString(10), r.GetInt32(11)),
            new SqlParameter("@cod_restaurante", codRestaurante));

    public async Task<bool> TakeAsync(int numPedido, int codChef)
    {
        var result = await db.QueryAsync(
            "sp_tomar_pedido",
            r => r.GetInt32(0),
            new SqlParameter("@num_pedido", numPedido),
            new SqlParameter("@cod_chef", codChef));
        return result.Single() == 1;
    }

    public async Task<bool> CompleteLineAsync(int numPedido, int numLinea, int codChef)
    {
        var result = await db.QueryAsync(
            "sp_completar_linea",
            r => r.GetInt32(0),
            new SqlParameter("@num_pedido", numPedido),
            new SqlParameter("@num_linea", numLinea),
            new SqlParameter("@cod_chef", codChef));
        return result.Single() == 1;
    }
}

public class SqlReportRepository(SqlDatabase db) : IReportRepository
{
    private static SqlParameter Restaurant(int codRestaurante) => new("@cod_restaurante", codRestaurante);

    public async Task<IReadOnlyList<DishSales>> TopSoldAsync(int codRestaurante) =>
        await db.QueryAsync("sp_top_platos_vendidos",
            r => new DishSales(r.GetString(0), r.GetInt32(1)), Restaurant(codRestaurante));

    public async Task<IReadOnlyList<DishProfit>> TopProfitAsync(int codRestaurante) =>
        await db.QueryAsync("sp_top_platos_ganancia",
            r => new DishProfit(r.GetString(0), r.GetInt32(1), r.GetDecimal(2)), Restaurant(codRestaurante));

    public async Task<IReadOnlyList<ClientOrders>> TopClientsAsync(int codRestaurante) =>
        await db.QueryAsync("sp_top_clientes",
            r => new ClientOrders(r.GetString(0), r.GetString(1), r.GetInt32(2)), Restaurant(codRestaurante));

    public async Task<IReadOnlyList<(int NumPedido, string Plato)>> DishesByOrderAsync(int codRestaurante) =>
        await db.QueryAsync("sp_platos_por_pedido",
            r => (r.GetInt32(0), r.GetString(1)), Restaurant(codRestaurante));
}
