
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, Upload } from 'lucide-react';
import CameraCapture from '@/components/CameraCapture';
import ImageUploader from '@/components/ImageUploader';

interface DragDropTabsProps {
  onFileSelect: (file: File) => void;
}

const DragDropTabs = ({ onFileSelect }: DragDropTabsProps) => {
  const [activeTab, setActiveTab] = useState<string>('upload');

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const handleFileSelected = (file: File) => {
    // Process image before passing to parent component
    // This would be a good place to add preprocessing if needed
    onFileSelect(file);
  };

  return (
    <Tabs defaultValue="upload" value={activeTab} onValueChange={handleTabChange} className="w-full">
      <TabsList className="grid grid-cols-2 w-full mb-6">
        <TabsTrigger value="upload" className="flex items-center">
          <Upload className="mr-2 h-4 w-4" /> Upload Image
        </TabsTrigger>
        <TabsTrigger value="camera" className="flex items-center">
          <Camera className="mr-2 h-4 w-4" /> Use Camera
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="upload">
        <ImageUploader onImageUploaded={handleFileSelected} />
      </TabsContent>
      
      <TabsContent value="camera">
        <CameraCapture onImageCaptured={handleFileSelected} />
      </TabsContent>
    </Tabs>
  );
};

export default DragDropTabs;
