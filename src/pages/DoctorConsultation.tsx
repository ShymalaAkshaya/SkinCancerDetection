
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, MapPin, Calendar, Phone, Mail, Star } from 'lucide-react';
import { toast } from "sonner";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: number;
  address: string;
  distance: string;
  image: string;
  availableSlots: string[];
}

const doctorsData: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialty: 'Dermatologist',
    rating: 4.9,
    experience: 15,
    address: '123 Medical Center Dr, Suite 101, Los Angeles, CA',
    distance: '2.3 miles away',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableSlots: ['Today, 2:00 PM', 'Today, 4:30 PM', 'Tomorrow, 9:00 AM', 'Tomorrow, 11:30 AM']
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialty: 'Dermatologic Surgeon',
    rating: 4.8,
    experience: 12,
    address: '456 Healthcare Blvd, Suite 205, Los Angeles, CA',
    distance: '3.1 miles away',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableSlots: ['Tomorrow, 10:00 AM', 'Tomorrow, 2:30 PM', 'Friday, 9:30 AM', 'Friday, 3:00 PM']
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialty: 'Dermatologist',
    rating: 4.7,
    experience: 10,
    address: '789 Wellness Ave, Suite 150, Los Angeles, CA',
    distance: '1.7 miles away',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableSlots: ['Today, 3:15 PM', 'Friday, 11:00 AM', 'Friday, 1:45 PM', 'Next Monday, 2:00 PM']
  },
  {
    id: '4',
    name: 'Dr. James Williams',
    specialty: 'Dermatopathologist',
    rating: 4.9,
    experience: 18,
    address: '321 Health Street, Suite 300, Los Angeles, CA',
    distance: '4.2 miles away',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableSlots: ['Tomorrow, 1:00 PM', 'Next Tuesday, 10:30 AM', 'Next Tuesday, 3:30 PM', 'Next Wednesday, 9:15 AM']
  }
];

const DoctorConsultation = () => {
  const [location, setLocation] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [searchResults, setSearchResults] = useState<Doctor[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  
  const handleSearch = () => {
    // In a real app, this would be an API call using the location and specialty filters
    // For demo purposes, we'll just return all the doctors
    setSearchResults(doctorsData);
    setHasSearched(true);
    toast.success('Found doctors in your area');
  };
  
  const handleBookAppointment = (doctor: Doctor, slot: string) => {
    toast.success(`Appointment booked with ${doctor.name} for ${slot}`);
  };
  
  const renderStarRating = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
        />
      );
    }
    return <div className="flex space-x-1">{stars}</div>;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 pt-16">
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2 gradient-heading">Find a Dermatologist</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Connect with experienced dermatologists in your area for professional skin evaluations and treatments.
            </p>
          </div>
          
          <Card className="mb-10">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="mr-2 h-5 w-5 text-derma-purple" /> 
                Search for Specialists
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-3">
                <div className="space-y-2">
                  <label htmlFor="location" className="text-sm font-medium">
                    Your Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
                    <Input
                      id="location"
                      placeholder="City or Zip Code"
                      className="pl-9"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="specialty" className="text-sm font-medium">
                    Specialty
                  </label>
                  <Select value={specialty} onValueChange={setSpecialty}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dermatologist">Dermatologist</SelectItem>
                      <SelectItem value="dermatologic-surgeon">Dermatologic Surgeon</SelectItem>
                      <SelectItem value="dermatopathologist">Dermatopathologist</SelectItem>
                      <SelectItem value="pediatric-dermatologist">Pediatric Dermatologist</SelectItem>
                      <SelectItem value="cosmetic-dermatologist">Cosmetic Dermatologist</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  className="bg-derma-purple hover:bg-derma-deep-purple mt-auto"
                  onClick={handleSearch}
                >
                  <Search className="mr-2 h-4 w-4" /> Search
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {hasSearched && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold gradient-heading">
                {searchResults.length > 0 
                  ? `Found ${searchResults.length} Specialists Near You` 
                  : 'No specialists found in your area'}
              </h2>
              
              {searchResults.map((doctor) => (
                <Card key={doctor.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="md:col-span-1">
                        <img 
                          src={doctor.image} 
                          alt={doctor.name}
                          className="w-full h-full object-cover md:aspect-square"
                        />
                      </div>
                      
                      <div className="md:col-span-2 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold">{doctor.name}</h3>
                            <p className="text-gray-600">{doctor.specialty}</p>
                            <div className="flex items-center mt-1">
                              {renderStarRating(doctor.rating)}
                              <span className="ml-2 text-sm text-gray-600">{doctor.rating} · {doctor.experience} yrs exp</span>
                            </div>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                            {doctor.distance}
                          </div>
                        </div>
                        
                        <div className="mb-4 text-sm">
                          <div className="flex items-start mb-2">
                            <MapPin className="h-4 w-4 mr-2 mt-0.5 text-gray-500" />
                            <span>{doctor.address}</span>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                              <Phone className="h-4 w-4 mr-2 text-gray-500" />
                              <a href="tel:+1234567890" className="text-derma-purple hover:underline">
                                Book via phone
                              </a>
                            </div>
                            <div className="flex items-center">
                              <Mail className="h-4 w-4 mr-2 text-gray-500" />
                              <a href="mailto:contact@example.com" className="text-derma-purple hover:underline">
                                Send message
                              </a>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6">
                          <h4 className="font-semibold mb-3 flex items-center">
                            <Calendar className="h-4 w-4 mr-2 text-derma-purple" />
                            Available Appointment Slots
                          </h4>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {doctor.availableSlots.map((slot) => (
                              <Button
                                key={slot}
                                variant="outline"
                                className="text-derma-purple border-derma-purple hover:bg-derma-soft-purple"
                                onClick={() => handleBookAppointment(doctor, slot)}
                              >
                                {slot}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          <div className="mt-10">
            <Card>
              <CardHeader>
                <CardTitle>Telemedicine Options Available</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Many dermatologists now offer virtual consultations for initial screenings and follow-up appointments.
                  Telemedicine can be a convenient option for:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Initial skin assessments</li>
                  <li>Following up on treatments</li>
                  <li>Prescription refills</li>
                  <li>Getting second opinions</li>
                </ul>
                <Button className="w-full md:w-auto bg-derma-purple hover:bg-derma-deep-purple">
                  Find Telemedicine Providers
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default DoctorConsultation;
