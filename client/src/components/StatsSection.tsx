import { useAnalytics } from "@/hooks/use-analytics";
import { BrutalCard } from "./BrutalComponents";
import { Activity, Flame, Video, UploadCloud, ListVideo } from "lucide-react";
import { motion } from "framer-motion";

export function StatsSection() {
  const { data: stats, isLoading, isError } = useAnalytics();

  if (isLoading) {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
      {[1, 2, 3, 4].map(i => (
        <BrutalCard key={i} className="h-32 bg-gray-200" />
      ))}
    </div>;
  }

  if (isError || !stats) {
    return <BrutalCard color="white" className="border-red-500 text-red-500">
      Failed to load analytics. Is the backend running?
    </BrutalCard>;
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      <motion.div variants={item}>
        <BrutalCard color="muted" className="relative overflow-hidden group">
          <div className="flex flex-col h-full justify-between">
            <span className="font-display font-bold text-sm uppercase opacity-80">Total Videos</span>
            <div className="flex items-end justify-between mt-4">
              <span className="text-5xl font-black">{stats.totalVideos}</span>
              <Video className="w-8 h-8 opacity-50 group-hover:scale-110 transition-transform" />
            </div>
          </div>
        </BrutalCard>
      </motion.div>

      <motion.div variants={item}>
        <BrutalCard color="accent" className="relative overflow-hidden group">
          <div className="flex flex-col h-full justify-between">
            <span className="font-display font-bold text-sm uppercase opacity-90 text-white">Best Viral Score</span>
            <div className="flex items-end justify-between mt-4 text-white">
              <span className="text-5xl font-black">{stats.bestViralScore}</span>
              <Flame className="w-8 h-8 opacity-70 group-hover:scale-110 transition-transform" />
            </div>
          </div>
        </BrutalCard>
      </motion.div>

      <motion.div variants={item}>
        <BrutalCard color="secondary" className="relative overflow-hidden group">
          <div className="flex flex-col h-full justify-between">
            <span className="font-display font-bold text-sm uppercase opacity-80">Ready to Upload</span>
            <div className="flex items-end justify-between mt-4">
              <span className="text-5xl font-black">{stats.videosReady}</span>
              <Activity className="w-8 h-8 opacity-50 group-hover:scale-110 transition-transform" />
            </div>
          </div>
        </BrutalCard>
      </motion.div>

      <motion.div variants={item}>
        <BrutalCard color="white" className="relative overflow-hidden group">
          <div className="flex flex-col h-full justify-between">
            <span className="font-display font-bold text-sm uppercase opacity-60">In Upload Queue</span>
            <div className="flex items-end justify-between mt-4">
              <span className="text-5xl font-black">{stats.uploadQueue}</span>
              <UploadCloud className="w-8 h-8 opacity-30 group-hover:scale-110 transition-transform" />
            </div>
          </div>
        </BrutalCard>
      </motion.div>
    </motion.div>
  );
}
