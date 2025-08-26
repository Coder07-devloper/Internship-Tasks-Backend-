import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Users, MapPin, CheckCircle } from 'lucide-react';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Welcome to <span className="text-primary-600">EventHub</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover, create, and manage amazing events. Connect with people who share your interests.
        </p>
        <div className="flex justify-center space-x-4">
          {user ? (
            <Link to="/events" className="btn btn-primary text-lg px-8 py-3">
              Browse Events
            </Link>
          ) : (
            <>
              <Link to="/register" className="btn btn-primary text-lg px-8 py-3">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-secondary text-lg px-8 py-3">
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="h-8 w-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Create Events</h3>
          <p className="text-gray-600">
            Easily create and manage your own events with our intuitive platform.
          </p>
        </div>
        
        <div className="text-center">
          <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Join Events</h3>
          <p className="text-gray-600">
            Discover and register for events that interest you with just a few clicks.
          </p>
        </div>
        
        <div className="text-center">
          <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="h-8 w-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Find Locations</h3>
          <p className="text-gray-600">
            Browse events by location and find exciting activities near you.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
              1
            </div>
            <h4 className="font-semibold mb-2">Sign Up</h4>
            <p className="text-gray-600 text-sm">Create your account in seconds</p>
          </div>
          
          <div className="text-center">
            <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
              2
            </div>
            <h4 className="font-semibold mb-2">Browse Events</h4>
            <p className="text-gray-600 text-sm">Find events that match your interests</p>
          </div>
          
          <div className="text-center">
            <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
              3
            </div>
            <h4 className="font-semibold mb-2">Register</h4>
            <p className="text-gray-600 text-sm">Join events with one click</p>
          </div>
          
          <div className="text-center">
            <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
              4
            </div>
            <h4 className="font-semibold mb-2">Attend</h4>
            <p className="text-gray-600 text-sm">Enjoy your event and connect with others</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 text-white rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-xl mb-6 opacity-90">
          Join thousands of users who are already creating and attending amazing events.
        </p>
        {user ? (
          <Link to="/create-event" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
            Create Your First Event
          </Link>
        ) : (
          <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
            Join EventHub Today
          </Link>
        )}
      </div>
    </div>
  );
};

export default Home;
