import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import EventCard from '../components/EventCard';
import { Calendar, Users, Plus } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const MyEvents = () => {
  const [events, setEvents] = useState({ organized: [], registered: [] });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('organized');
  const { user } = useAuth();

  useEffect(() => {
    fetchMyEvents();
  }, []);

  const fetchMyEvents = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/users/my-events');
      setEvents(response.data);
    } catch (error) {
      toast.error('Failed to fetch your events');
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    try {
      await axios.post(`/api/events/${eventId}/register`);
      toast.success('Successfully registered for event!');
      fetchMyEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to register for event');
    }
  };

  const handleCancelRegistration = async (eventId) => {
    try {
      await axios.delete(`/api/events/${eventId}/register`);
      toast.success('Registration cancelled successfully!');
      fetchMyEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel registration');
    }
  };

  const isRegistered = (event) => {
    return event.registeredUsers?.some(userId => userId === user?.id);
  };

  const canEdit = (event) => {
    return event.organizer?._id === user?.id;
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Events</h1>
          <p className="text-gray-600 mt-2">
            Manage your organized events and track your registrations
          </p>
        </div>
        <Link to="/create-event" className="btn btn-primary flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>Create New Event</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('organized')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'organized'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>Organized ({events.organized.length})</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('registered')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'registered'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Registered ({events.registered.length})</span>
            </div>
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'organized' ? (
          <div>
            {events.organized.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Calendar className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No organized events</h3>
                <p className="text-gray-600 mb-4">
                  You haven't created any events yet. Start by creating your first event!
                </p>
                <Link to="/create-event" className="btn btn-primary">
                  Create Your First Event
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.organized.map((event) => (
                  <EventCard
                    key={event._id}
                    event={event}
                    onRegister={handleRegister}
                    onCancelRegistration={handleCancelRegistration}
                    isRegistered={isRegistered(event)}
                    canEdit={canEdit(event)}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            {events.registered.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Users className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No registered events</h3>
                <p className="text-gray-600 mb-4">
                  You haven't registered for any events yet. Browse available events to get started!
                </p>
                <Link to="/events" className="btn btn-primary">
                  Browse Events
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.registered.map((event) => (
                  <EventCard
                    key={event._id}
                    event={event}
                    onRegister={handleRegister}
                    onCancelRegistration={handleCancelRegistration}
                    isRegistered={isRegistered(event)}
                    canEdit={canEdit(event)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600 mb-2">
            {events.organized.length}
          </div>
          <div className="text-gray-600">Events Organized</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600 mb-2">
            {events.registered.length}
          </div>
          <div className="text-gray-600">Events Registered</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600 mb-2">
            {events.organized.filter(e => e.status === 'approved').length}
          </div>
          <div className="text-gray-600">Approved Events</div>
        </div>
      </div>
    </div>
  );
};

export default MyEvents;
