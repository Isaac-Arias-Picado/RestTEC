using MongoDB.Bson;
using MongoDB.Driver;

namespace RestTec.Api.Repositories;

// Lee el feedback guardado en MongoDB
public class MongoFeedbackRepository(IMongoDatabase database) : IFeedbackRepository
{
    public async Task<IReadOnlyDictionary<int, int>> GetStarsAsync()
    {
        var documents = await database.GetCollection<BsonDocument>("feedback")
            .Find(FilterDefinition<BsonDocument>.Empty)
            .ToListAsync();
        return documents.ToDictionary(d => d["num_pedido"].ToInt32(), d => d["estrellas"].ToInt32());
    }
}
