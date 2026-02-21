
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader, AlertCircle } from 'lucide-react';
import DragDropTabs from '@/components/DragDropTabs';
import ResultDisplay from '@/components/ResultDisplay';
import { analyzeSkinImage, PredictionResult } from '@/services/api';
import { toast } from "sonner";
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

const Detection = () => {
  const { isAuthenticated } = useAuth();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setError(null);
    
    // Auto-start analysis when file is selected
    handleAnalyzeImage(file);
  };

  const handleAnalyzeImage = async (file: File) => {
    if (!file) return;

    try {
      setIsAnalyzing(true);
      setError(null);
      
      const result = await analyzeSkinImage(file);
      setResult(result);
      
      // Update toast logic for more accurate messaging
      const benignConditions = ['No Cancer Detected', 'Benign Keratosis', 'Dermatofibroma', 'Vascular Lesion'];
      
      if (benignConditions.includes(result.cancerType)) {
        toast.success(`Analysis complete: ${result.cancerType}`);
      } else if (result.cancerType === 'Actinic Keratosis') {
        toast.warning('Analysis complete: Potential pre-cancerous condition detected');
      } else {
        toast.warning(`Analysis complete: ${result.cancerType} detected`);
      }
    } catch (err) {
      console.error('Error analyzing image:', err);
      setError('Failed to analyze image. Please try again.');
      toast.error('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 pt-16">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2 gradient-heading">Skin Cancer Detection</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Upload or take a photo of your skin concern and get an instant analysis powered by advanced AI technology.
            </p>
          </div>
          
          {!isAuthenticated && !isAnalyzing && !result && (
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-start">
                    <AlertCircle className="text-amber-500 h-5 w-5 mt-0.5 mr-2" />
                    <div>
                      <p className="text-sm font-medium">For the best experience, we recommend creating an account</p>
                      <p className="text-xs text-gray-500">Save your analysis history and get personalized recommendations</p>
                    </div>
                  </div>
                  <div className="flex flex-shrink-0">
                    <Link to="/">
                      <Button variant="outline" className="border-derma-purple text-derma-purple hover:bg-derma-soft-purple">
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          {!isAnalyzing && !result ? (
            <Card>
              <CardHeader>
                <CardTitle>Upload or Capture Image</CardTitle>
                <CardDescription>
                  For best results, ensure the image is clear, well-lit, and focused on the skin area of concern.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DragDropTabs onFileSelect={handleFileSelect} />
              </CardContent>
            </Card>
          ) : isAnalyzing ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="mb-4">
                <Loader className="h-12 w-12 text-derma-purple animate-spin" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Analyzing your image...</h2>
              <p className="text-gray-600 text-center max-w-md">
                Our AI is examining the image for potential skin conditions. 
                This will take just a few moments.
              </p>
              
              {previewUrl && (
                <div className="mt-6 rounded-lg overflow-hidden shadow-md max-w-xs">
                  <img src={previewUrl} alt="Uploaded skin" className="w-full" />
                </div>
              )}
            </div>
          ) : error ? (
            <Card>
              <CardContent className="p-8 text-center">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">Analysis Error</h2>
                <p className="text-gray-600 mb-6">{error}</p>
                <Button onClick={resetAnalysis}>Try Again</Button>
              </CardContent>
            </Card>
          ) : (
            <>
              {result && previewUrl && (
                <div className="mb-6">
                  <ResultDisplay result={result} imageUrl={previewUrl} />
                  
                  <div className="mt-6 text-center">
                    <Button 
                      variant="outline" 
                      onClick={resetAnalysis}
                      className="border-derma-purple text-derma-purple hover:bg-derma-soft-purple"
                    >
                      Analyze Another Image
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
          
          <div className="mt-10">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Important Information</h3>
                <p className="text-sm text-gray-600 mb-4">
                  This app is designed as a screening tool only and should not replace professional medical advice.
                  Always consult with a qualified healthcare provider for any skin concerns.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <Link to="/skin-care-tips">
                    <Button variant="outline" className="w-full border-derma-purple text-derma-purple hover:bg-derma-soft-purple">
                      View Skin Care Tips
                    </Button>
                  </Link>
                  <Link to="/doctor-consultation">
                    <Button className="w-full bg-derma-purple hover:bg-derma-deep-purple">
                      Find a Dermatologist
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Detection;
