import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { 
  Users, 
  Calendar, 
  Settings, 
  CheckCircle, 
  XCircle, 
  Trash2,
  Eye,
  UserCheck,
  UserX
} from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminPanel = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('pending-events');
  const [pendingEvents, setPendingEvents] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [eventsResponse, usersResponse] = await Promise.all([
        axios.get('/api/events?status=pending'),
        axios.get('/api/users')
      ]);
      setPendingEvents(eventsResponse.data);
      setAllUsers(usersResponse.data);
    } catch (error) {
      toast.error('Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveEvent = async (eventId, status) => {
    setActionLoading(true);
    try {
      await axios.put(`/api/events/${eventId}/approve`, { status });
      toast.success(`Event ${status} successfully!`);
      fetchData();
    } catch (error) {
      toast.error('Failed to update event status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    setActionLoading(true);
    try {
      await axios.delete(`/api/events/${eventId}`);
      toast.success('Event deleted successfully!');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete event');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateUserRole = async (userId, newRole) => {
    setActionLoading(true);
    try {
      await axios.put(`/api/users/${userId}/role`, { role: newRole });
      toast.success(`User role updated to ${newRole}`);
      fetchData();
    } catch (error) {
      toast.error('Failed to update user role');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This will also delete all their events.')) {
      return;
    }

    setActionLoading(true);
    try {
      await axios.delete(`/api/users/${userId}`);
      toast.success('User deleted successfully!');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete user');
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (date) => {
    return format(new Date(date), 'MMM dd, yyyy');
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
        <p className="text-gray-600">You don't have permission to access the admin panel.</p>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
        <p className="text-gray-600 mt-2">
          Manage events, users, and system settings
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-yellow-600 mb-2">
            {pendingEvents.length}
          </div>
          <div className="text-gray-600">Pending Events</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600 mb-2">
            {allUsers.length}
          </div>
          <div className="text-gray-600">Total Users</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">
            {allUsers.filter(u => u.role === 'admin').length}
          </div>
          <div className="text-gray-600">Admin Users</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('pending-events')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pending-events'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>Pending Events ({pendingEvents.length})</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'users'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>User Management ({allUsers.length})</span>
            </div>
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'pending-events' ? (
          <div>
            {pendingEvents.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Calendar className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No pending events</h3>
                <p className="text-gray-600">All events have been reviewed.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingEvents.map((event) => (
                  <div key={event._id} className="card">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {event.title}
                        </h3>
                        <p className="text-gray-600 mb-2">{event.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <span>Date: {formatDate(event.date)}</span>
                          <span>Time: {event.time}</span>
                          <span>Location: {event.location}</span>
                          <span>Capacity: {event.capacity}</span>
                          <span>Organizer: {event.organizer?.name}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleApproveEvent(event._id, 'approved')}
                            disabled={actionLoading}
                            className="btn bg-green-600 text-white hover:bg-green-700 text-sm"
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </button>
                          <button
                            onClick={() => handleApproveEvent(event._id, 'rejected')}
                            disabled={actionLoading}
                            className="btn bg-red-600 text-white hover:bg-red-700 text-sm"
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </button>
                        </div>
                        <button
                          onClick={() => handleDeleteEvent(event._id)}
                          disabled={actionLoading}
                          className="btn btn-danger text-sm"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="space-y-4">
              {allUsers.map((user) => (
                <div key={user._id} className="card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {user.name}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin' 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {user.role}
                        </span>
                      </div>
                      <p className="text-gray-600">{user.email}</p>
                      <p className="text-sm text-gray-500">
                        Joined: {formatDate(user.createdAt)}
                      </p>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      <div className="flex space-x-2">
                        {user.role === 'user' ? (
                          <button
                            onClick={() => handleUpdateUserRole(user._id, 'admin')}
                            disabled={actionLoading}
                            className="btn bg-blue-600 text-white hover:bg-blue-700 text-sm"
                          >
                            <UserCheck className="h-4 w-4 mr-1" />
                            Make Admin
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUpdateUserRole(user._id, 'user')}
                            disabled={actionLoading}
                            className="btn bg-gray-600 text-white hover:bg-gray-700 text-sm"
                          >
                            <UserX className="h-4 w-4 mr-1" />
                            Remove Admin
                          </button>
                        )}
                      </div>
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        disabled={actionLoading}
                        className="btn btn-danger text-sm"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete User
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
