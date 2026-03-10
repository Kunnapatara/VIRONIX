import { useViralAnalysis } from "@/hooks/use-viral-analysis";
import { BrutalCard, BrutalBadge } from "./BrutalComponents";
import { TrendingUp, BarChart3, Eye, Heart, Zap } from "lucide-react";
import { motion } from "framer-motion";

export function ViralTrendAnalyzer() {
  const { data, isLoading } = useViralAnalysis();

  if (isLoading) {
    return <BrutalCard className="h-full animate-pulse bg-gray-100" />;
  }

  const topTrends = data?.topTrends || [];
  const insights = data?.insights;

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Top 5 Viral Trends Widget */}
      <BrutalCard className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-6 pb-4 border-b-4 border-black">
          <h2 className="text-2xl font-black flex items-center gap-2">
            <TrendingUp className="text-accent" /> 
            Top 5 Viral Trends
          </h2>
          <BrutalBadge color="accent">Viral Score</BrutalBadge>
        </div>

        <div className="flex-1 overflow-auto space-y-4">
          {topTrends.length === 0 ? (
            <div className="text-center py-10 opacity-50 font-bold">No performance data yet.</div>
          ) : (
            topTrends.map((trend, idx) => (
              <motion.div 
                key={trend.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 bg-white brutal-border rounded-xl brutal-shadow-sm flex items-center justify-between"
              >
                <div className="flex-1">
                  <h3 className="font-black text-lg uppercase">{trend.name}</h3>
                  <div className="flex gap-4 mt-1 text-sm font-bold opacity-70">
                    <span className="flex items-center gap-1"><Eye size={14} /> {trend.views}</span>
                    <span className="flex items-center gap-1"><Heart size={14} /> {trend.likes}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-primary flex items-center justify-end gap-1">
                    <Zap size={20} fill="currentColor" />
                    {trend.viralScore}
                  </div>
                  <div className="text-[10px] font-black uppercase opacity-50">Engagement: {trend.engagementRatio}</div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </BrutalCard>

      {/* Insight Box */}
      <BrutalCard color="secondary" className="h-auto">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-6 h-6" />
          <h2 className="text-xl font-black uppercase">Performance Insights</h2>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-xs font-black uppercase opacity-70">Avg Views</div>
            <div className="text-2xl font-black">{insights?.avgViews || 0}</div>
          </div>
          <div className="text-center">
            <div className="text-xs font-black uppercase opacity-70">Avg Likes</div>
            <div className="text-2xl font-black">{insights?.avgLikes || 0}</div>
          </div>
          <div className="text-center">
            <div className="text-xs font-black uppercase opacity-70">Eng. Ratio</div>
            <div className="text-2xl font-black">{insights?.avgEngagementRatio || 0}</div>
          </div>
        </div>
      </BrutalCard>
    </div>
  );
}