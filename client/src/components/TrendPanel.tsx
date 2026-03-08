import { useTrends } from "@/hooks/use-trends";
import { BrutalCard, BrutalBadge } from "./BrutalComponents";
import { TrendingUp, Zap } from "lucide-react";

export function TrendPanel() {
  const { data: trends, isLoading } = useTrends();

  return (
    <BrutalCard className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 pb-4 border-b-4 border-black">
        <h2 className="text-2xl font-black flex items-center gap-2">
          <TrendingUp className="text-primary" /> 
          TikTok Trends
        </h2>
        <BrutalBadge color="muted" className="animate-pulse">Live Data</BrutalBadge>
      </div>

      <div className="flex-1 overflow-auto pr-2 space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-100 rounded-lg brutal-border animate-pulse" />
            ))}
          </div>
        ) : !trends?.length ? (
          <div className="text-center py-10 opacity-50 font-bold">
            No trends analyzed yet. Start generating!
          </div>
        ) : (
          trends.map((trend) => (
            <div key={trend.id} className="p-4 bg-white brutal-border rounded-xl brutal-shadow-sm hover:translate-x-1 transition-transform cursor-default">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg leading-tight line-clamp-1 flex-1">
                  "{trend.hook}"
                </h3>
                <div className="flex items-center gap-1 font-black text-accent shrink-0">
                  <Zap className="w-4 h-4" fill="currentColor" /> {trend.score}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                <BrutalBadge color="secondary">{trend.puzzleStyle}</BrutalBadge>
                <BrutalBadge color="white">{trend.captionFormat}</BrutalBadge>
              </div>
            </div>
          ))
        )}
      </div>
    </BrutalCard>
  );
}
