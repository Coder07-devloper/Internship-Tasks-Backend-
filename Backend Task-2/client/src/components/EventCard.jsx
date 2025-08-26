import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

const EventCard = ({ event, onRegister, onCancelRegistration, isRegistered, canEdit }) => {
  const formatDate = (date) => {
    return format(new Date(date), 'MMM dd, yyyy');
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

  return (
    <div className="card hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-900">{event.title}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
          {event.status}
        </span>
      </div>
      
      <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-500">
          <Calendar className="h-4 w-4 mr-2" />
          {formatDate(event.date)}
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <Clock className="h-4 w-4 mr-2" />
          {event.time}
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <MapPin className="h-4 w-4 mr-2" />
          {event.location}
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <Users className="h-4 w-4 mr-2" />
          {event.currentRegistrations || 0} / {event.capacity} registered
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Organized by {event.organizer?.name}
        </div>
        
        <div className="flex space-x-2">
          <Link 
            to={`/events/${event._id}`}
            className="btn btn-secondary text-sm"
          >
            View Details
          </Link>
          
          {event.status === 'approved' && (
            <>
              {isRegistered ? (
                <button
                  onClick={() => onCancelRegistration(event._id)}
                  className="btn btn-danger text-sm"
                >
                  Cancel
                </button>
              ) : (
                <button
                  onClick={() => onRegister(event._id)}
                  disabled={event.currentRegistrations >= event.capacity}
                  className="btn btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Register
                </button>
              )}
            </>
          )}
          
          {canEdit && (
            <Link 
              to={`/events/${event._id}/edit`}
              className="btn btn-secondary text-sm"
            >
              Edit
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
