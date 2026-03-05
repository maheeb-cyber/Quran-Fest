import { useState } from "react";
import { Mic, Square, Upload, Play, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAudioRecorder } from "@/hooks/use-audio-recorder";
import { cn } from "@/lib/utils";

interface AudioInputProps {
  value: string | null;
  onChange: (base64: string | null) => void;
  error?: string;
}

export function AudioInput({ value, onChange, error: formError }: AudioInputProps) {
  const [mode, setMode] = useState<"record" | "upload">("record");
  const {
    isRecording,
    startRecording,
    stopRecording,
    audioBase64,
    setAudioBase64,
    recordingDuration,
    clearAudio,
    error: recorderError
  } = useAudioRecorder();

  // Sync internal recorder state with form state
  const handleSetAudio = (base64: string | null) => {
    setAudioBase64(base64);
    onChange(base64);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      handleSetAudio(reader.result as string);
    };
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const hasAudio = !!value;

  return (
    <div className="space-y-4">
      <div className="flex bg-black/40 p-1 rounded-xl border border-primary/20">
        <button
          type="button"
          onClick={() => { setMode("record"); if (!hasAudio) clearAudio(); }}
          className={cn(
            "flex-1 py-2 text-sm font-semibold rounded-lg transition-all",
            mode === "record" ? "bg-primary text-primary-foreground shadow-sm" : "text-slate-400 hover:text-primary"
          )}
        >
          Record Mic
        </button>
        <button
          type="button"
          onClick={() => { setMode("upload"); if (!hasAudio) clearAudio(); }}
          className={cn(
            "flex-1 py-2 text-sm font-semibold rounded-lg transition-all",
            mode === "upload" ? "bg-primary text-primary-foreground shadow-sm" : "text-slate-400 hover:text-primary"
          )}
        >
          Upload File
        </button>
      </div>

      <div className="min-h-[160px] flex flex-col items-center justify-center border-2 border-dashed border-primary/20 rounded-xl p-6 bg-black/20 relative overflow-hidden transition-colors hover:border-primary/50">
        
        {hasAudio ? (
          <div className="flex flex-col items-center gap-4 w-full z-10">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
              <Play fill="currentColor" className="w-8 h-8 ml-1" />
            </div>
            <p className="text-sm font-medium text-primary">Audio Ready</p>
            <audio src={value} controls className="w-full max-w-sm h-10 rounded-md invert" />
            <Button 
              type="button" 
              variant="outline" 
              size="sm" 
              onClick={() => handleSetAudio(null)}
              className="text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
            >
              <Trash2 className="w-4 h-4 mr-2" /> Remove Audio
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 z-10 w-full">
            {mode === "record" ? (
              <>
                <button
                  type="button"
                  onClick={isRecording ? stopRecording : startRecording}
                  className={cn(
                    "w-20 h-20 rounded-full flex items-center justify-center text-primary-foreground transition-all shadow-lg",
                    isRecording 
                      ? "bg-destructive animate-pulse shadow-destructive/50" 
                      : "bg-primary hover:bg-primary/90 hover:scale-105 shadow-primary/30"
                  )}
                >
                  {isRecording ? <Square className="w-8 h-8 fill-current" /> : <Mic className="w-8 h-8" />}
                </button>
                <div className="text-center">
                  <p className="text-lg font-bold text-primary font-mono">
                    {formatTime(recordingDuration)}
                  </p>
                  <p className="text-sm text-slate-400">
                    {isRecording ? "Recording in progress..." : "Tap to start recording"}
                  </p>
                </div>
              </>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer group">
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors border border-primary/20">
                  <Upload className="w-8 h-8" />
                </div>
                <span className="text-sm font-semibold text-primary">Click to browse files</span>
                <span className="text-xs text-slate-500 mt-1">MP3, WAV, M4A up to 10MB</span>
                <input 
                  type="file" 
                  accept="audio/*" 
                  className="hidden" 
                  onChange={handleFileUpload} 
                />
              </label>
            )}
          </div>
        )}
      </div>
      
      {(recorderError || formError) && (
        <p className="text-sm text-destructive font-medium">
          {recorderError || formError}
        </p>
      )}
    </div>
  );
}
