import React, { useState } from 'react';
import { BarChart, Users, Briefcase, FileCheck, MessageCircle, Settings, Plus, Filter, Search } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', name: 'Dashboard', icon: BarChart },
    { id: 'jobs', name: 'Job Management', icon: Briefcase },
    { id: 'candidates', name: 'Candidates', icon: Users },
    { id: 'applications', name: 'Applications', icon: FileCheck },
    { id: 'messages', name: 'Messages', icon: MessageCircle },
    { id: 'settings', name: 'Settings', icon: Settings }
  ];

  const stats = [
    { label: 'Total Candidates', value: '2,450', change: '+12%', color: 'blue' },
    { label: 'Active Jobs', value: '156', change: '+8%', color: 'green' },
    { label: 'Pending Applications', value: '89', change: '+5%', color: 'yellow' },
    { label: 'This Month Placements', value: '23', change: '+15%', color: 'purple' }
  ];

  const recentJobs = [
    {
      id: 1,
      title: 'Senior Nurse - Emergency',
      employer: 'Dubai Health Authority',
      location: 'Dubai, UAE',
      salary: '$3,200 - $4,000',
      status: 'Active',
      applications: 45,
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Construction Project Manager',
      employer: 'Saudi Construction Group',
      location: 'Riyadh, Saudi Arabia',
      salary: '$4,500 - $5,500',
      status: 'Active',
      applications: 32,
      posted: '1 day ago'
    },
    {
      id: 3,
      title: 'Head Chef',
      employer: 'Qatar Premium Hotels',
      location: 'Doha, Qatar',
      salary: '$3,800 - $4,800',
      status: 'Draft',
      applications: 0,
      posted: 'Today'
    }
  ];

  const recentCandidates = [
    {
      id: 1,
      name: 'Almaz Tadesse',
      profession: 'Registered Nurse',
      experience: '5 years',
      status: 'Interview Scheduled',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    },
    {
      id: 2,
      name: 'Mohammed Ahmed',
      profession: 'Civil Engineer',
      experience: '8 years',
      status: 'Document Review',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    },
    {
      id: 3,
      name: 'Sarah Bekele',
      profession: 'Software Developer',
      experience: '3 years',
      status: 'Active',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <div className="text-center mb-6 pb-6 border-b border-gray-200">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800">Admin Panel</h3>
                <p className="text-sm text-gray-600">Job Raha Management</p>
              </div>

              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-green-100 text-green-600 font-medium'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
                  <button className="btn-primary px-4 py-2 rounded-lg flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Job
                  </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-gray-600">{stat.label}</p>
                        <span className={`text-xs font-medium ${
                          stat.color === 'green' ? 'text-green-600' : 
                          stat.color === 'blue' ? 'text-blue-600' :
                          stat.color === 'yellow' ? 'text-yellow-600' : 'text-purple-600'
                        }`}>
                          {stat.change}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Recent Jobs */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Job Postings</h2>
                  <div className="space-y-4">
                    {recentJobs.map((job) => (
                      <div key={job.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-800">{job.title}</h3>
                            <p className="text-gray-600 text-sm">{job.employer} • {job.location}</p>
                            <p className="text-green-600 font-medium text-sm">{job.salary}</p>
                          </div>
                          <div className="text-right">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              job.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                              {job.status}
                            </span>
                            <p className="text-sm text-gray-600 mt-1">{job.applications} applications</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Candidates */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Candidate Activity</h2>
                  <div className="space-y-4">
                    {recentCandidates.map((candidate) => (
                      <div key={candidate.id} className="flex items-center space-x-4">
                        <img
                          src={candidate.avatar}
                          alt={candidate.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{candidate.name}</h3>
                          <p className="text-gray-600 text-sm">{candidate.profession} • {candidate.experience}</p>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {candidate.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'jobs' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold text-gray-800">Job Management</h1>
                  <button className="btn-primary px-4 py-2 rounded-lg flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Job
                  </button>
                </div>

                {/* Search and Filter */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Search jobs..."
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <button className="flex items-center px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Filter className="w-5 h-5 mr-2" />
                      Filters
                    </button>
                  </div>
                </div>

                {/* Job List */}
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <div key={job.id} className="bg-white rounded-xl shadow-sm p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800">{job.title}</h3>
                          <p className="text-gray-600">{job.employer} • {job.location}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            job.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {job.status}
                          </span>
                          <button className="text-blue-600 hover:text-blue-700 font-medium">Edit</button>
                          <button className="text-red-600 hover:text-red-700 font-medium">Delete</button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div>Salary: {job.salary}</div>
                        <div>Applications: {job.applications}</div>
                        <div>Posted: {job.posted}</div>
                        <div>Status: {job.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add other tab content for candidates, applications, etc. */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;