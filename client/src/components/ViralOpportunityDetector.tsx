import { useViralOpportunities } from "@/hooks/use-viral-opportunities";
import { BrutalCard, BrutalBadge } from "./BrutalComponents";
import { Lightbulb, TrendingUp, Video, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";

export function ViralOpportunityDetector() {
  const { data: opportunities, isLoading } = useViralOpportunities();

  if (isLoading) {
    return <BrutalCard className="h-full animate-pulse bg-gray-100" />;
  }

  const getCompetitionColor = (level: string) => {
    switch (level) {
      case "LOW": return "success";
      case "MEDIUM": return "secondary";
      case "HIGH": return "destructive";
      default: return "muted";
    }
  };

  return (
    <BrutalCard className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 pb-4 border-b-4 border-black">
        <h2 className="text-2xl font-black flex items-center gap-2">
          <Lightbulb className="text-muted" fill="currentColor" /> 
          Viral Opportunities
        </h2>
        <BrutalBadge color="primary">AI Detected</BrutalBadge>
      </div>

      <div className="flex-1 overflow-auto space-y-4">
        {!opportunities?.length ? (
          <div className="text-center py-10 opacity-50 font-bold">Scanning for opportunities...</div>
        ) : (
          opportunities.map((opp, idx) => (
            <motion.div 
              key={opp.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-4 bg-white brutal-border rounded-xl brutal-shadow-sm hover:translate-x-1 transition-transform"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-black text-lg uppercase leading-tight">{opp.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <BrutalBadge color={getCompetitionColor(opp.competition)} className="text-[10px]">
                      {opp.competition} Competition
                    </BrutalBadge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-accent flex items-center justify-end gap-1">
                    <Target size={20} />
                    {opp.opportunityScore}
                  </div>
                  <div className="text-[10px] font-black uppercase opacity-50">Opp. Score</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t-2 border-black/5">
                <div className="flex items-center gap-2">
                  <TrendingUp size={14} className="text-primary" />
                  <div className="text-xs font-bold">
                    <span className="opacity-60 uppercase block text-[10px]">Growth</span>
                    +{opp.viewsGrowth} views/vid
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Video size={14} className="text-secondary" />
                  <div className="text-xs font-bold">
                    <span className="opacity-60 uppercase block text-[10px]">Videos</span>
                    {opp.videoCount} total
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </BrutalCard>
  );
}