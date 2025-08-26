import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  User, 
  Edit, 
  Trash2,
  CheckCircle,
  XCircle,
  ArrowLeft
} from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/events/${id}`);
      setEvent(response.data);
    } catch (error) {
      toast.error('Failed to fetch event details');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setActionLoading(true);
    try {
      await axios.post(`/api/events/${id}/register`);
      toast.success('Successfully registered for event!');
      fetchEvent();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to register for event');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancelRegistration = async () => {
    setActionLoading(true);
    try {
      await axios.delete(`/api/events/${id}/register`);
      toast.success('Registration cancelled successfully!');
      fetchEvent();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel registration');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    setActionLoading(true);
    try {
      await axios.delete(`/api/events/${id}`);
      toast.success('Event deleted successfully!');
      navigate('/events');
    } catch (error) {
      toast.error('Failed to delete event');
    } finally {
      setActionLoading(false);
    }
  };

  const handleApprove = async (status) => {
    setActionLoading(true);
    try {
      await axios.put(`/api/events/${id}/approve`, { status });
      toast.success(`Event ${status} successfully!`);
      fetchEvent();
    } catch (error) {
      toast.error('Failed to update event status');
    } finally {
      setActionLoading(false);
    }
  };

  const isRegistered = () => {
    return event?.registeredUsers?.some(userId => userId === user?.id);
  };

  const canEdit = () => {
    return user && (event?.organizer?._id === user.id || isAdmin);
  };

  const formatDate = (date) => {
    return format(new Date(date), 'EEEE, MMMM dd, yyyy');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!event) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Event not found</h2>
        <Link to="/events" className="btn btn-primary">
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('/events')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Events</span>
        </button>
        
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
            {event.status}
          </span>
          {canEdit() && (
            <div className="flex space-x-2">
              <Link
                to={`/events/${id}/edit`}
                className="btn btn-secondary text-sm"
              >
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Link>
              <button
                onClick={handleDelete}
                disabled={actionLoading}
                className="btn btn-danger text-sm"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Event Details */}
      <div className="card mb-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.title}</h1>
          <p className="text-gray-600 text-lg">{event.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Calendar className="h-5 w-5 text-gray-400" />
              <span className="text-gray-700">{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="h-5 w-5 text-gray-400" />
              <span className="text-gray-700">{event.time}</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-gray-400" />
              <span className="text-gray-700">{event.location}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="h-5 w-5 text-gray-400" />
              <span className="text-gray-700">
                {event.currentRegistrations || 0} / {event.capacity} registered
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Organized by</h3>
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-400" />
                <span className="text-gray-700">{event.organizer?.name}</span>
              </div>
            </div>
            
            {event.status === 'approved' && (
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">Registration</h3>
                {isRegistered() ? (
                  <button
                    onClick={handleCancelRegistration}
                    disabled={actionLoading}
                    className="btn btn-danger w-full"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Cancel Registration
                  </button>
                ) : (
                  <button
                    onClick={handleRegister}
                    disabled={actionLoading || (event.currentRegistrations >= event.capacity)}
                    className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Register for Event
                  </button>
                )}
                
                {event.currentRegistrations >= event.capacity && !isRegistered() && (
                  <p className="text-sm text-red-600">This event is at full capacity</p>
                )}
              </div>
            )}

            {isAdmin && event.status === 'pending' && (
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">Admin Actions</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleApprove('approved')}
                    disabled={actionLoading}
                    className="btn bg-green-600 text-white hover:bg-green-700 flex-1"
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleApprove('rejected')}
                    disabled={actionLoading}
                    className="btn bg-red-600 text-white hover:bg-red-700 flex-1"
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Reject
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Attendees List */}
      {event.registeredUsers && event.registeredUsers.length > 0 && (
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Attendees ({event.registeredUsers.length})
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {event.registeredUsers.map((attendee) => (
              <div
                key={attendee._id}
                className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
              >
                <User className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">{attendee.name}</p>
                  <p className="text-sm text-gray-500">{attendee.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EventDetail;
