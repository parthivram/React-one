import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Bug, 
  Lightbulb, 
  Settings, 
  Users,
  Send,
  User,
  Mail,
  MessageSquare,
  Camera,
  Star
} from 'lucide-react';

const Issues: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    priority: '',
    title: '',
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/issues', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          category: formData.category,
          priority: formData.priority,
          title: formData.title,
          description: formData.description,
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        alert(data.message);
        setFormData({
          name: '',
          email: '',
          phone: '',
          category: '',
          priority: '',
          title: '',
          description: '',
        });
      } else {
        alert(data.error || 'Failed to submit issue');
      }
    } catch (error) {
      console.error('Issue submission error:', error);
      alert('Network error. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const issueTypes = [
    {
      icon: Bug,
      title: 'Technical Issues',
      description: 'Website, app, or digital service problems',
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: Settings,
      title: 'Facility Issues',
      description: 'Building maintenance, cleanliness, or equipment',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Users,
      title: 'Service Issues',
      description: 'Staff behavior, service quality, or accessibility',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Lightbulb,
      title: 'Suggestions',
      description: 'Ideas for improvement or new features',
      color: 'bg-yellow-100 text-yellow-600',
    },
  ];

  const recentIssues = [
    {
      id: '#001',
      title: 'Audio system not working during evening prayers',
      status: 'Resolved',
      priority: 'High',
      date: '2025-01-10',
    },
    {
      id: '#002',
      title: 'Parking area needs better lighting',
      status: 'In Progress',
      priority: 'Medium',
      date: '2025-01-08',
    },
    {
      id: '#003',
      title: 'Suggestion: Add online donation feature',
      status: 'Under Review',
      priority: 'Low',
      date: '2025-01-05',
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <AlertTriangle className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Report Issues & Suggestions</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Help us improve by reporting issues or sharing your valuable suggestions. Your feedback matters to us.
          </p>
        </div>

        {/* Issue Types */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">What can we help you with?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {issueTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className={`w-12 h-12 ${type.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{type.title}</h3>
                  <p className="text-gray-600 text-sm">{type.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Report Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Report an Issue or Suggestion</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                        placeholder="Your full name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                        placeholder="Your email address"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                      Issue Category *
                    </label>
                    <select
                      id="category"
                      name="category"
                      required
                      value={formData.category}
                      onChange={handleChange}
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select category</option>
                      <option value="technical">Technical Issues</option>
                      <option value="facility">Facility Issues</option>
                      <option value="service">Service Issues</option>
                      <option value="suggestion">Suggestions</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-2">
                      Priority Level *
                    </label>
                    <select
                      id="priority"
                      name="priority"
                      required
                      value={formData.priority}
                      onChange={handleChange}
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select priority</option>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                    Issue Title *
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    placeholder="Brief description of the issue"
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Detailed Description *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-4 h-5 w-5 text-gray-400" />
                    <textarea
                      id="description"
                      name="description"
                      required
                      rows={6}
                      value={formData.description}
                      onChange={handleChange}
                     className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                      placeholder="Please provide as much detail as possible about the issue or suggestion..."
                    />
                  </div>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-400 transition-colors">
                  <Camera className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">
                    <span className="font-medium">Attach photos or files</span>
                    <br />
                    <span className="text-sm">PNG, JPG, PDF up to 10MB (Optional)</span>
                  </p>
                </div>

                <button
                  type="submit"
                 className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                >
                  <Send className="h-5 w-5" />
                  <span>Submit Report</span>
                </button>
              </form>
            </div>
          </div>

          {/* Recent Issues Sidebar */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Issues</h3>
              <div className="space-y-4">
                {recentIssues.map((issue, index) => (
                  <div key={index} className="border-l-4 border-indigo-400 pl-4 py-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-600">{issue.id}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        issue.status === 'Resolved' 
                          ? 'bg-green-100 text-green-800'
                          : issue.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {issue.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-800 font-medium mb-1">{issue.title}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Priority: {issue.priority}</span>
                      <span>{issue.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6">
              <div className="text-center">
                <Star className="h-12 w-12 text-indigo-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">Thank You!</h3>
                <p className="text-gray-600 text-sm">
                  Your feedback helps us improve our services and maintain the temple's sacred environment.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Need Immediate Help?</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                    <AlertTriangle className="h-4 w-4 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Emergency</p>
                    <p className="text-xs text-gray-600">(555) 987-6543</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                    <Mail className="h-4 w-4 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email Support</p>
                    <p className="text-xs text-gray-600">support@templemanagement.org</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Issues;