
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PredictionResult, skinCancerInfo } from '@/services/api';
import { CheckCircle, AlertCircle, ArrowRight, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface ResultDisplayProps {
  result: PredictionResult;
  imageUrl: string;
}

const ResultDisplay = ({ result, imageUrl }: ResultDisplayProps) => {
  const { cancerType, confidence } = result;
  const info = skinCancerInfo[cancerType];
  
  // Update the isCancer check to properly identify benign conditions
  const benignConditions = ['No Cancer Detected', 'Benign Keratosis', 'Dermatofibroma', 'Vascular Lesion'];
  const isCancer = !benignConditions.includes(cancerType);
  
  const getConfidenceColorClass = (confidence: number) => {
    if (confidence > 90) return 'bg-green-500';
    if (confidence > 75) return 'bg-green-400';
    if (confidence > 60) return 'bg-yellow-400';
    return 'bg-orange-400';
  };
  
  const getRiskBadgeClass = (risk: string) => {
    switch (risk) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Moderate to High':
        return 'bg-orange-100 text-orange-800';
      case 'Moderate':
        return 'bg-orange-100 text-orange-800';
      case 'Low to Moderate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      case 'Very Low':
      default:
        return 'bg-green-100 text-green-800';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <CardHeader className={`${isCancer ? 'bg-red-50' : 'bg-green-50'} py-4`}>
          <CardTitle className="flex items-center">
            {isCancer ? (
              <>
                <AlertCircle className="mr-2 h-5 w-5 text-red-500" />
                <span>Analysis Result: <span className="text-red-600">{cancerType}</span></span>
              </>
            ) : (
              <>
                <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
                <span>Analysis Result: <span className="text-green-600">{cancerType}</span></span>
              </>
            )}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <img 
                src={imageUrl} 
                alt="Analyzed skin" 
                className="w-full rounded-md object-cover aspect-square"
              />
              
              <div className="mt-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">Prediction Confidence</span>
                  <span className="text-sm font-bold">{confidence}%</span>
                </div>
                <Progress value={confidence} className={`h-2 ${getConfidenceColorClass(confidence)}`} />
                <p className="text-xs text-gray-500 mt-1">
                  Higher confidence indicates more reliable prediction
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center mb-1">
                  <span className="font-semibold mr-2">Risk Level:</span> 
                  <span className={`text-sm px-2 py-0.5 rounded-full ${getRiskBadgeClass(info.riskLevel)}`}>
                    {info.riskLevel}
                  </span>
                </div>
                <p className="text-gray-700 text-sm">{info.description}</p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-1">Recommended Specialist:</h4>
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2 text-derma-purple" />
                  <span className="text-sm font-medium">{info.specialistType}</span>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-1">Recommendations:</h4>
                <p className="text-gray-700 text-sm">{info.recommendations}</p>
              </div>
              
              {isCancer && (
                <div className="bg-red-50 p-4 rounded-md border border-red-200">
                  <h4 className="font-semibold text-red-700 mb-1">Important Notice:</h4>
                  <p className="text-sm text-red-600">
                    This is only a preliminary analysis. Please consult with a dermatologist for a definitive diagnosis
                    and treatment plan. Early detection and treatment are crucial for skin cancer.
                  </p>
                </div>
              )}
              
              <div className="pt-2">
                <Link to="/doctor-consultation">
                  <Button className="w-full bg-derma-purple hover:bg-derma-deep-purple">
                    Find a {info.specialistType} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              
              <div>
                <Link to="/skin-care-tips">
                  <Button variant="outline" className="w-full border-derma-purple text-derma-purple hover:bg-derma-soft-purple">
                    View Skin Care Tips
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResultDisplay;
