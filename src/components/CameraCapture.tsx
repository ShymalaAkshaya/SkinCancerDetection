
import React, { useRef, useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Camera, X, RefreshCw } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from "sonner";

interface CameraCaptureProps {
  onImageCaptured: (file: File) => void;
}

const CameraCapture = ({ onImageCaptured }: CameraCaptureProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');

  useEffect(() => {
    return () => {
      // Cleanup function to stop camera when component unmounts
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      setError(null);
      
      if (stream) {
        // Stop any existing stream
        stream.getTracks().forEach(track => track.stop());
      }
      
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      setError('Failed to access camera. Please make sure you have granted camera permissions.');
      toast.error('Camera access failed. Please check your permissions.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setIsCameraActive(false);
    }
  };

  const switchCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    
    if (isCameraActive) {
      stopCamera();
      setTimeout(() => {
        startCamera();
      }, 300);
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      // Draw current video frame to canvas
      const context = canvas.getContext('2d');
      if (context) {
        if (facingMode === 'user') {
          // Flip horizontally for selfie mode
          context.translate(canvas.width, 0);
          context.scale(-1, 1);
        }
        
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Convert canvas to data URL
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        setCapturedImage(dataUrl);
        
        // Convert data URL to File object
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], `skin-image-${Date.now()}.jpg`, { type: 'image/jpeg' });
            onImageCaptured(file);
          }
        }, 'image/jpeg', 0.9);
        
        // Stop the camera after capturing
        stopCamera();
      }
    }
  };

  const resetCapture = () => {
    setCapturedImage(null);
    startCamera();
  };

  return (
    <Card className="w-full max-w-md mx-auto overflow-hidden">
      <CardContent className="p-0 relative">
        {capturedImage ? (
          <div className="relative">
            <img 
              src={capturedImage} 
              alt="Captured" 
              className="w-full object-contain max-h-[400px]"
            />
            <div className="absolute bottom-4 right-4 space-x-2">
              <Button
                variant="destructive"
                size="icon"
                onClick={resetCapture}
                className="rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="relative">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline
              className="w-full object-cover max-h-[400px]"
              style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
            />
            <canvas ref={canvasRef} className="hidden" />
            
            {error && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/70 p-4">
                <div className="text-white text-center">
                  <p className="mb-4">{error}</p>
                  <Button onClick={startCamera} className="bg-derma-purple hover:bg-derma-deep-purple">
                    Try Again
                  </Button>
                </div>
              </div>
            )}
            
            <div className="absolute bottom-4 right-4 space-x-2">
              {isCameraActive ? (
                <>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={switchCamera}
                    className="bg-white/80 hover:bg-white rounded-full"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                  <Button
                    className="bg-derma-purple hover:bg-derma-deep-purple rounded-full h-12 w-12"
                    onClick={captureImage}
                  >
                    <span className="sr-only">Take Photo</span>
                    <div className="w-6 h-6 rounded-full border-2 border-white" />
                  </Button>
                </>
              ) : (
                <Button
                  className="bg-derma-purple hover:bg-derma-deep-purple"
                  onClick={startCamera}
                >
                  <Camera className="h-4 w-4 mr-2" /> Start Camera
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CameraCapture;
