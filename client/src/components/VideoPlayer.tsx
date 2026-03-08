import { useVideos } from "@/hooks/use-videos";
import { BrutalCard, BrutalBadge } from "./BrutalComponents";
import { Play, Cat, Star, Hash, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";

export function VideoPlayer() {
  const { data: videos, isLoading } = useVideos();
  const [currentIndex, setCurrentIndex] = useState(0);

  const readyVideos = videos?.filter(v => v.status === 'ready' || v.status === 'uploaded') || [];
  const currentVideo = readyVideos[currentIndex];

  useEffect(() => {
    // If current video drops out of bounds, reset
    if (readyVideos.length > 0 && currentIndex >= readyVideos.length) {
      setCurrentIndex(0);
    }
  }, [readyVideos.length, currentIndex]);

  if (isLoading) {
    return <BrutalCard className="h-full flex items-center justify-center bg-gray-100 animate-pulse">
      <Cat className="w-16 h-16 opacity-20" />
    </BrutalCard>;
  }

  if (!currentVideo) {
    return (
      <BrutalCard className="h-full flex flex-col items-center justify-center text-center bg-muted/20">
        <Cat className="w-16 h-16 mb-4 text-primary opacity-50" />
        <h3 className="text-xl font-black uppercase mb-2">No Videos Ready</h3>
        <p className="opacity-70 font-medium max-w-xs">
          Generate some videos to preview them here before they get uploaded to TikTok & Shorts!
        </p>
      </BrutalCard>
    );
  }

  return (
    <BrutalCard className="h-full flex flex-col p-0 overflow-hidden bg-black text-white relative">
      {/* Simulate Video Player */}
      <div className="flex-1 relative bg-zinc-900 flex items-center justify-center group">
        {/* Placeholder for actual video - using styling to look like a shorts player */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10" />
        
        {/* Background texture to make it look interesting */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=60')] bg-cover bg-center" />
        
        <Play className="w-16 h-16 text-white opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all z-20 cursor-pointer drop-shadow-lg" fill="white" />
        
        {/* Shorts style overlay UI */}
        <div className="absolute right-4 bottom-24 flex flex-col gap-6 z-20 items-center">
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 bg-gray-800 rounded-full brutal-border flex items-center justify-center">
              <Star className="text-muted" fill="currentColor" />
            </div>
            <span className="text-xs font-bold">{currentVideo.viralScore}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 bg-gray-800 rounded-full brutal-border flex items-center justify-center">
              <MessageSquare className="text-white" />
            </div>
            <span className="text-xs font-bold">10k</span>
          </div>
        </div>

        {/* Video Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
          <BrutalBadge color="primary" className="mb-3 block w-max border-white">{currentVideo.status}</BrutalBadge>
          <h3 className="text-xl font-bold mb-2 drop-shadow-md">{currentVideo.title}</h3>
          
          <div className="flex flex-wrap gap-2 text-sm">
            {currentVideo.hookUsed && (
              <span className="bg-black/50 px-2 py-1 rounded backdrop-blur-sm border border-white/20 flex items-center gap-1">
                <Hash className="w-3 h-3" /> {currentVideo.hookUsed}
              </span>
            )}
            {currentVideo.puzzleUsed && (
              <span className="bg-black/50 px-2 py-1 rounded backdrop-blur-sm border border-white/20 flex items-center gap-1">
                <Hash className="w-3 h-3" /> {currentVideo.puzzleUsed}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Playlist Controls */}
      <div className="h-16 bg-white border-t-4 border-black flex items-center justify-between px-4 text-black">
        <div className="font-bold text-sm">
          Video {currentIndex + 1} of {readyVideos.length}
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="p-2 border-2 border-black rounded hover:bg-gray-100 disabled:opacity-50"
          >
            Prev
          </button>
          <button 
            onClick={() => setCurrentIndex(prev => Math.min(readyVideos.length - 1, prev + 1))}
            disabled={currentIndex === readyVideos.length - 1}
            className="p-2 border-2 border-black rounded hover:bg-gray-100 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </BrutalCard>
  );
}
