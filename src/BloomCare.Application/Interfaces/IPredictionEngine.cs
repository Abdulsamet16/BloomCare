using BloomCare.Application.Models;
using BloomCare.Domain.Entities;

namespace BloomCare.Application.Interfaces;

public interface IPredictionEngine
{
    PredictionResultDto CalculatePrediction(IEnumerable<CycleLog> userCycles, IEnumerable<DailySymptomLog>? recentSymptoms = null);
}
