import { StatsSection } from "@/components/StatsSection";
import { ViralTrendAnalyzer } from "@/components/ViralTrendAnalyzer";
import { ViralOpportunityDetector } from "@/components/ViralOpportunityDetector";
import { UploadQueue } from "@/components/UploadQueue";
import { VideoPlayer } from "@/components/VideoPlayer";
import { BrutalButton } from "@/components/BrutalComponents";
import { useGenerateVideos } from "@/hooks/use-videos";
import { Factory, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { mutate: generateVideos, isPending } = useGenerateVideos();
  const { toast } = useToast();

  const handleGenerate = () => {
    generateVideos(100, {
      onSuccess: () => {
        toast({
          title: "Factory Started!",
          description: "Generating 100 viral videos. Watch the stats update.",
          className: "border-4 border-black rounded-xl shadow-[4px_4px_0_0_#000] bg-muted font-bold",
        });
      },
      onError: (error) => {
        toast({
          title: "Error starting factory",
          description: error.message,
          variant: "destructive",
          className: "border-4 border-black rounded-xl shadow-[4px_4px_0_0_#000] font-bold",
        });
      }
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-[1600px] mx-auto flex flex-col gap-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b-8 border-black">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary brutal-border shadow-[4px_4px_0_0_#000] rounded-xl flex items-center justify-center -rotate-6">
            <Factory className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-black drop-shadow-[2px_2px_0_rgba(255,92,0,1)]">
              AI Talking Cats
            </h1>
            <p className="font-bold text-lg opacity-80 uppercase tracking-widest">Viral Content Machine</p>
          </div>
        </div>

        <motion.div 
          animate={isPending ? { scale: [1, 1.05, 1], rotate: [0, -2, 2, 0] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <BrutalButton 
            variant="muted" 
            size="xl" 
            onClick={handleGenerate}
            disabled={isPending}
            className="group"
          >
            <Sparkles className="text-accent group-hover:animate-spin" />
            {isPending ? "Generating 100 Videos..." : "Generate 100 Videos"}
          </BrutalButton>
        </motion.div>
      </header>

      {/* Stats Row */}
      <section>
        <StatsSection />
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[800px]">
        {/* Left Column - Analysis & Opportunities */}
        <div className="lg:col-span-4 flex flex-col gap-6 h-full">
          <div className="flex-1 min-h-[400px]">
            <ViralTrendAnalyzer />
          </div>
          <div className="flex-1 min-h-[400px]">
            <ViralOpportunityDetector />
          </div>
        </div>

        {/* Center Column - Preview */}
        <div className="lg:col-span-4 h-[500px] lg:h-full">
          <VideoPlayer />
        </div>

        {/* Right Column - Queue */}
        <div className="lg:col-span-4 h-[500px] lg:h-full">
          <UploadQueue />
        </div>
      </section>
    </div>
  );
}