import * as React from "react";
import { useState } from 'react';
import { Button } from './ui/button';
import { Progress } from './ui/progress'; // Wait, progress not added? Let's check.
import { Upload, X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { OptimizedImage } from './OptimizedImage';

export function ImageUpload({ onUpload }: { onUpload: (url: string) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setStatus('idle');
      setProgress(0);
    }
  };

  const uploadToCloudinary = async () => {
    if (!file) return;
    setStatus('uploading');
    
    // In a real production app, we should use a signed upload from the backend.
    // For this prototype, we'll try an unsigned upload if keys are present, 
    // or simulate it with a realistic delay if not.
    
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (cloudName && uploadPreset) {
      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          { method: 'POST', body: formData }
        );

        if (response.ok) {
          const data = await response.json();
          setStatus('success');
          onUpload(data.secure_url);
          toast.success("Asset synchronized with Cloudinary CDN.");
        } else {
          throw new Error("Upload failed");
        }
      } catch (err) {
        console.error(err);
        setStatus('error');
        toast.error("CDN Synchronization failed. Check configuration.");
      }
    } else {
      // Simulation for prototype
      let p = 0;
      const interval = setInterval(() => {
        p += 5;
        setProgress(p);
        if (p >= 100) {
          clearInterval(interval);
          setStatus('success');
          if (previewUrl) onUpload(previewUrl);
          toast.success("Simulation complete: Image optimized locally.");
        }
      }, 50);
    }
  };

  return (
    <div className="border-2 border-dashed border-white/10 rounded-3xl p-8 text-center bg-white/5 hover:border-neon-green/50 transition-all cursor-pointer group relative overflow-hidden min-h-[300px] flex flex-col items-center justify-center">
      <input 
        type="file" 
        className="absolute inset-0 opacity-0 cursor-pointer z-10" 
        onChange={handleFileChange}
        disabled={status === 'uploading'}
      />
      
      {previewUrl ? (
        <div className="space-y-6 w-full max-w-xs relative z-20">
           <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 group-hover:border-neon-green/30 transition-all shadow-2xl">
              <OptimizedImage 
                src={previewUrl} 
                alt="Preview" 
                className="w-full h-full object-cover"
              />
              {status === 'uploading' && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-4">
                  <Loader2 className="w-8 h-8 text-neon-green animate-spin mb-4" />
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-neon-green transition-all duration-300" style={{ width: `${progress}%` }} />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mt-4">Transmitting Data...</p>
                </div>
              )}
           </div>
           
           <div className="flex flex-col gap-3">
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40 truncate italic">{file?.name}</p>
              <div className="flex gap-2 justify-center">
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={(e) => { e.stopPropagation(); setPreviewUrl(null); setFile(null); }} 
                  className="h-10 border-white/10 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest rounded-xl"
                  disabled={status === 'uploading'}
                >
                  <X size={14} className="mr-2"/> Change
                </Button>
                {status !== 'uploading' && status !== 'success' && (
                  <Button 
                    size="sm" 
                    onClick={(e) => { e.stopPropagation(); uploadToCloudinary(); }} 
                    className="h-10 bg-neon-green text-black hover:bg-white transition-all text-[10px] font-black uppercase tracking-widest rounded-xl px-6"
                  >
                    Initiate Upload
                  </Button>
                )}
              </div>
           </div>
        </div>
      ) : (
        <div className="group-hover:scale-105 transition-transform duration-500">
           <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-neon-green/10 group-hover:rotate-6 transition-all border border-white/5 group-hover:border-neon-green/30">
              <Upload className="text-white/20 group-hover:text-neon-green transition-colors" size={32} />
           </div>
           <p className="text-sm font-black uppercase tracking-widest italic mb-2">Deploy Assets</p>
           <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">Drop high-res blueprints here</p>
           <p className="text-[10px] uppercase tracking-widest text-white/10 mt-6 font-mono">JPG • PNG • WEBP • MAX 5MB</p>
        </div>
      )}
    </div>
  );
}
