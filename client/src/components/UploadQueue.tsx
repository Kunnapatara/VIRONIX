import { useQueue, useUploadQueueMutation } from "@/hooks/use-videos";
import { BrutalCard, BrutalButton, BrutalBadge } from "./BrutalComponents";
import { UploadCloud, CheckCircle2, AlertCircle, Clock, Loader2 } from "lucide-react";
import { format } from "date-fns";

export function UploadQueue() {
  const { data: queue, isLoading } = useQueue();
  const { mutate: upload, isPending } = useUploadQueueMutation();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'uploaded': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'failed': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'uploading': return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
      default: return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'uploaded': return <BrutalBadge color="success">Uploaded</BrutalBadge>;
      case 'failed': return <BrutalBadge color="destructive">Failed</BrutalBadge>;
      case 'uploading': return <BrutalBadge color="secondary">Uploading</BrutalBadge>;
      case 'ready': return <BrutalBadge color="primary">Ready</BrutalBadge>;
      default: return <BrutalBadge color="white">{status}</BrutalBadge>;
    }
  };

  const readyToUploadCount = queue?.filter(v => v.status === 'ready').length || 0;

  return (
    <BrutalCard className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 pb-4 border-b-4 border-black">
        <h2 className="text-2xl font-black flex items-center gap-2">
          <UploadCloud className="text-primary" /> 
          Upload Queue
        </h2>
        <BrutalButton 
          variant="primary" 
          size="sm" 
          disabled={readyToUploadCount === 0 || isPending}
          onClick={() => upload()}
        >
          {isPending ? "Uploading..." : `Upload Ready (${readyToUploadCount})`}
        </BrutalButton>
      </div>

      <div className="flex-1 overflow-auto pr-2 space-y-3">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-16 bg-gray-100 rounded-lg brutal-border animate-pulse" />
            ))}
          </div>
        ) : !queue?.length ? (
          <div className="flex flex-col items-center justify-center py-12 opacity-50">
            <UploadCloud className="w-12 h-12 mb-4" />
            <p className="font-bold">Queue is empty</p>
          </div>
        ) : (
          queue.map((video) => (
            <div key={video.id} className="flex items-center gap-4 p-3 bg-white brutal-border rounded-xl hover:bg-gray-50 transition-colors">
              <div className="shrink-0 bg-gray-100 p-2 rounded-lg brutal-border">
                {getStatusIcon(video.status)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm truncate">{video.title}</h4>
                <p className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                  Score: <span className="font-bold text-accent">{video.viralScore}</span> • 
                  {video.createdAt ? format(new Date(video.createdAt), "MMM d, h:mm a") : 'Just now'}
                </p>
              </div>
              <div className="shrink-0">
                {getStatusBadge(video.status)}
              </div>
            </div>
          ))
        )}
      </div>
    </BrutalCard>
  );
}
