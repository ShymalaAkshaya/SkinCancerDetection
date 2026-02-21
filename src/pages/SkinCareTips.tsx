
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sun, Droplets, Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const SkinCareTips = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 pt-16">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2 gradient-heading">Skin Care Tips</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Protect your skin health with these essential tips and best practices for preventing skin cancer.
            </p>
          </div>
          
          <Tabs defaultValue="prevention" className="mb-10">
            <TabsList className="grid grid-cols-3 max-w-md mx-auto mb-8">
              <TabsTrigger value="prevention" className="flex items-center justify-center">
                <Shield className="mr-2 h-4 w-4" /> Prevention
              </TabsTrigger>
              <TabsTrigger value="detection" className="flex items-center justify-center">
                <AlertTriangle className="mr-2 h-4 w-4" /> Detection
              </TabsTrigger>
              <TabsTrigger value="daily" className="flex items-center justify-center">
                <Sun className="mr-2 h-4 w-4" /> Daily Care
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="prevention">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="mr-2 h-5 w-5 text-derma-purple" /> 
                    Skin Cancer Prevention Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-derma-soft-purple bg-opacity-50 p-5 rounded-lg">
                      <h3 className="font-bold text-lg mb-3 flex items-center">
                        <Sun className="mr-2 h-5 w-5 text-derma-deep-purple" /> 
                        Sun Protection
                      </h3>
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-derma-deep-purple mr-2 mt-1 flex-shrink-0" />
                          <span>Apply broad-spectrum sunscreen with SPF 30+ daily, even on cloudy days</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-derma-deep-purple mr-2 mt-1 flex-shrink-0" />
                          <span>Reapply sunscreen every 2 hours and after swimming or sweating</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-derma-deep-purple mr-2 mt-1 flex-shrink-0" />
                          <span>Seek shade during peak sun hours (10 AM to 4 PM)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-derma-deep-purple mr-2 mt-1 flex-shrink-0" />
                          <span>Wear UV-protective clothing, wide-brimmed hats, and sunglasses</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-derma-soft-purple bg-opacity-50 p-5 rounded-lg">
                      <h3 className="font-bold text-lg mb-3 flex items-center">
                        <AlertTriangle className="mr-2 h-5 w-5 text-derma-deep-purple" /> 
                        Avoid Risk Factors
                      </h3>
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-derma-deep-purple mr-2 mt-1 flex-shrink-0" />
                          <span>Avoid tanning beds and sunlamps completely</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-derma-deep-purple mr-2 mt-1 flex-shrink-0" />
                          <span>Be extra cautious around water, snow, and sand as they reflect UV rays</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-derma-deep-purple mr-2 mt-1 flex-shrink-0" />
                          <span>Take particular care if you have fair skin, light hair, or a family history of skin cancer</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-derma-deep-purple mr-2 mt-1 flex-shrink-0" />
                          <span>Be aware that some medications can increase sun sensitivity</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="p-5 rounded-lg border border-derma-purple">
                    <h3 className="font-bold text-lg mb-3">Regular Professional Check-ups</h3>
                    <p className="mb-4">
                      Annual skin exams by a dermatologist are recommended, especially if you:
                    </p>
                    <ul className="space-y-2 ml-6 list-disc">
                      <li>Have a personal or family history of skin cancer</li>
                      <li>Have many or atypical moles</li>
                      <li>Have fair skin, light eyes, or blonde/red hair</li>
                      <li>Have had significant sun exposure or sunburns in the past</li>
                      <li>Are over 50 years old</li>
                    </ul>
                    <div className="mt-4">
                      <Link to="/doctor-consultation">
                        <Button className="bg-derma-purple hover:bg-derma-deep-purple">
                          Find a Dermatologist
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="detection">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="mr-2 h-5 w-5 text-derma-purple" /> 
                    Early Detection Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="font-bold text-xl mb-4 gradient-heading">The ABCDE Rule for Melanoma Detection</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="border-l-4 border-derma-purple pl-4">
                          <h4 className="font-bold text-lg text-derma-purple">A - Asymmetry</h4>
                          <p className="text-gray-700">
                            One half of the mole doesn't match the other half in size, shape, color, or thickness.
                          </p>
                        </div>
                        
                        <div className="border-l-4 border-derma-purple pl-4">
                          <h4 className="font-bold text-lg text-derma-purple">B - Border</h4>
                          <p className="text-gray-700">
                            The edges are irregular, ragged, notched, or blurred.
                          </p>
                        </div>
                        
                        <div className="border-l-4 border-derma-purple pl-4">
                          <h4 className="font-bold text-lg text-derma-purple">C - Color</h4>
                          <p className="text-gray-700">
                            The color is not uniform and may include different shades of brown, black, or tan, as well as areas of red, white, or blue.
                          </p>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="border-l-4 border-derma-purple pl-4">
                          <h4 className="font-bold text-lg text-derma-purple">D - Diameter</h4>
                          <p className="text-gray-700">
                            Melanomas are usually larger than 6mm (the size of a pencil eraser), though they can be smaller.
                          </p>
                        </div>
                        
                        <div className="border-l-4 border-derma-purple pl-4">
                          <h4 className="font-bold text-lg text-derma-purple">E - Evolving</h4>
                          <p className="text-gray-700">
                            The mole is changing in size, shape, color, or elevation. Also watch for new symptoms like bleeding, itching, or crusting.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="font-bold text-xl mb-4 text-derma-purple">Self-Examination Tips</h3>
                    
                    <div className="space-y-4">
                      <p className="text-gray-700">
                        Perform a skin self-examination once a month using these steps:
                      </p>
                      
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">1</span>
                          </div>
                          <span>Examine your body front and back in the mirror, then right and left sides with arms raised.</span>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">2</span>
                          </div>
                          <span>Check your elbows, arms, underarms, and hands including between fingers and under nails.</span>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">3</span>
                          </div>
                          <span>Look at the backs of your legs, feet, between toes, and soles of your feet.</span>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">4</span>
                          </div>
                          <span>Use a hand mirror to examine your neck, back, scalp, and other areas that are hard to see.</span>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">5</span>
                          </div>
                          <span>Take photos of concerning moles to track changes over time.</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="mt-6 text-center">
                      <Link to="/detection">
                        <Button className="bg-derma-purple hover:bg-derma-deep-purple">
                          Use Our Detection Tool
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="daily">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Droplets className="mr-2 h-5 w-5 text-derma-purple" /> 
                    Daily Skin Care Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <h3 className="font-bold text-lg mb-3 text-derma-purple">Morning Routine</h3>
                      <ol className="space-y-3">
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">1</span>
                          </div>
                          <div>
                            <p className="font-medium">Gentle cleanser</p>
                            <p className="text-sm text-gray-600">Use a mild, pH-balanced cleanser suited to your skin type.</p>
                          </div>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">2</span>
                          </div>
                          <div>
                            <p className="font-medium">Antioxidant serum</p>
                            <p className="text-sm text-gray-600">Apply vitamin C or E serum to protect against environmental damage.</p>
                          </div>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">3</span>
                          </div>
                          <div>
                            <p className="font-medium">Moisturizer</p>
                            <p className="text-sm text-gray-600">Use a non-comedogenic moisturizer appropriate for your skin type.</p>
                          </div>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">4</span>
                          </div>
                          <div>
                            <p className="font-medium">Sunscreen</p>
                            <p className="text-sm text-gray-600">Apply broad-spectrum SPF 30+ as the final step, even on cloudy days.</p>
                          </div>
                        </li>
                      </ol>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <h3 className="font-bold text-lg mb-3 text-derma-purple">Evening Routine</h3>
                      <ol className="space-y-3">
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">1</span>
                          </div>
                          <div>
                            <p className="font-medium">Makeup removal</p>
                            <p className="text-sm text-gray-600">Use a gentle makeup remover or cleansing oil if wearing makeup.</p>
                          </div>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">2</span>
                          </div>
                          <div>
                            <p className="font-medium">Cleanser</p>
                            <p className="text-sm text-gray-600">Cleanse to remove dirt, oil, and environmental pollutants.</p>
                          </div>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">3</span>
                          </div>
                          <div>
                            <p className="font-medium">Treatment products</p>
                            <p className="text-sm text-gray-600">Apply retinoids, AHAs, or BHAs if recommended by your dermatologist.</p>
                          </div>
                        </li>
                        
                        <li className="flex items-start">
                          <div className="bg-derma-soft-purple rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <span className="text-derma-deep-purple font-semibold">4</span>
                          </div>
                          <div>
                            <p className="font-medium">Night moisturizer</p>
                            <p className="text-sm text-gray-600">Use a richer moisturizer to repair the skin barrier while you sleep.</p>
                          </div>
                        </li>
                      </ol>
                    </div>
                  </div>
                  
                  <div className="bg-derma-soft-purple bg-opacity-30 p-6 rounded-lg">
                    <h3 className="font-bold text-xl mb-3 text-derma-deep-purple">General Skin Health Tips</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-derma-deep-purple mr-2 mt-0.5 flex-shrink-0" />
                        <span>Stay hydrated by drinking plenty of water throughout the day</span>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-derma-deep-purple mr-2 mt-0.5 flex-shrink-0" />
                        <span>Eat a diet rich in antioxidants, vitamins, and minerals</span>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-derma-deep-purple mr-2 mt-0.5 flex-shrink-0" />
                        <span>Get adequate sleep to allow skin cells to regenerate</span>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-derma-deep-purple mr-2 mt-0.5 flex-shrink-0" />
                        <span>Manage stress through meditation, exercise, or other techniques</span>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-derma-deep-purple mr-2 mt-0.5 flex-shrink-0" />
                        <span>Avoid smoking and limit alcohol consumption</span>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-derma-deep-purple mr-2 mt-0.5 flex-shrink-0" />
                        <span>Regular exercise improves blood circulation to the skin</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-5 border border-derma-purple rounded-lg">
                    <h3 className="font-bold text-lg mb-3">When to See a Dermatologist</h3>
                    <p className="mb-4">
                      Consult a dermatologist if you have:
                    </p>
                    <ul className="space-y-2 ml-6 list-disc">
                      <li>A changing, bleeding, or non-healing skin lesion</li>
                      <li>Persistent skin conditions like acne or rosacea</li>
                      <li>Significant sun damage or premature aging concerns</li>
                      <li>A family history of skin cancer</li>
                      <li>Specific skin concerns that over-the-counter products don't address</li>
                    </ul>
                    <div className="mt-4">
                      <Link to="/doctor-consultation">
                        <Button className="bg-derma-purple hover:bg-derma-deep-purple">
                          Find a Dermatologist
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default SkinCareTips;
