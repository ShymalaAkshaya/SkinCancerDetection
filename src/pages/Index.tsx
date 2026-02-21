
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Camera, Upload, ChevronRight, Shield, Activity, Sun } from "lucide-react";

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-derma-soft-purple to-white py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h1 className="text-3xl md:text-5xl font-bold gradient-heading leading-tight">
                  Early Detection Saves Lives
                </h1>
                <p className="text-lg text-gray-700 md:pr-12">
                  DermaVisionAware helps you monitor your skin health by analyzing potential skin cancer signs with advanced technology.
                </p>
                <div className="pt-4 flex flex-wrap gap-4">
                  <Link to="/detection">
                    <Button className="bg-derma-purple hover:bg-derma-deep-purple text-white px-6 py-6 rounded-md">
                      Start Skin Analysis <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link to="/skin-care-tips">
                    <Button variant="outline" className="border-derma-purple text-derma-purple hover:bg-derma-soft-purple px-6 py-6 rounded-md">
                      Skin Care Tips
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="hidden md:block">
        
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3 gradient-heading">How It Works</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our app makes it easy to check your skin for potential issues and get quick results.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="card-shadow">
                <CardContent className="pt-6 px-6 pb-8 flex flex-col items-center text-center">
                  <div className="bg-derma-soft-purple p-4 rounded-full mb-5">
                    <Camera className="h-8 w-8 text-derma-purple" />
                  </div>
                  <h3 className="font-bold text-xl mb-3">Capture</h3>
                  <p className="text-gray-600">
                    Take a photo of the skin area you're concerned about using your device's camera.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-shadow">
                <CardContent className="pt-6 px-6 pb-8 flex flex-col items-center text-center">
                  <div className="bg-derma-soft-purple p-4 rounded-full mb-5">
                    <Upload className="h-8 w-8 text-derma-purple" />
                  </div>
                  <h3 className="font-bold text-xl mb-3">Upload</h3>
                  <p className="text-gray-600">
                    If you already have images, simply upload them to our secure system for analysis.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-shadow">
                <CardContent className="pt-6 px-6 pb-8 flex flex-col items-center text-center">
                  <div className="bg-derma-soft-purple p-4 rounded-full mb-5">
                    <Activity className="h-8 w-8 text-derma-purple" />
                  </div>
                  <h3 className="font-bold text-xl mb-3">Analyze</h3>
                  <p className="text-gray-600">
                    Get instant AI-powered analysis with detailed information about potential skin conditions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Use Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3 gradient-heading">Why Use DermaVisionAware</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Early detection is crucial for effective skin cancer treatment. Our app helps you monitor changes in your skin.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-start mb-4">
                  <div className="bg-derma-soft-purple p-2 rounded-md mr-4">
                    <Shield className="h-5 w-5 text-derma-purple" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Privacy Protected</h3>
                    <p className="text-gray-600">
                      Your images and health data are securely protected and never shared without your permission.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-start mb-4">
                  <div className="bg-derma-soft-purple p-2 rounded-md mr-4">
                    <Sun className="h-5 w-5 text-derma-purple" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Expert Backed</h3>
                    <p className="text-gray-600">
                      Our technology is developed with dermatologists and healthcare professionals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-start mb-4">
                  <div className="bg-derma-soft-purple p-2 rounded-md mr-4">
                    <Activity className="h-5 w-5 text-derma-purple" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Regular Monitoring</h3>
                    <p className="text-gray-600">
                      Track changes in your skin over time and receive reminders for regular check-ups.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-start mb-4">
                  <div className="bg-derma-soft-purple p-2 rounded-md mr-4">
                    <Camera className="h-5 w-5 text-derma-purple" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Easy To Use</h3>
                    <p className="text-gray-600">
                      Simple interface designed to make skin monitoring accessible to everyone.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-10">
              <Link to="/detection">
                <Button className="bg-derma-purple hover:bg-derma-deep-purple">
                  Start Your First Analysis <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4">
            <div className="bg-red-50 border border-red-100 rounded-lg p-6 max-w-3xl mx-auto">
              <h3 className="font-bold text-lg mb-2 text-red-800">Important Disclaimer</h3>
              <p className="text-gray-700 text-sm">
                DermaVisionAware is designed as a screening tool only and should not replace professional medical advice,
                diagnosis, or treatment. Always consult with a qualified healthcare provider for any skin concerns. Early
                detection and treatment of skin cancer significantly increases the chances of successful outcomes.
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
