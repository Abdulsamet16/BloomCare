using BloomCare.Application.Interfaces;
using BloomCare.Application.Services;
using Microsoft.Extensions.DependencyInjection;

namespace BloomCare.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(DependencyInjection).Assembly));
        services.AddScoped<IPredictionEngine, PredictionEngine>();

        return services;
    }
}
