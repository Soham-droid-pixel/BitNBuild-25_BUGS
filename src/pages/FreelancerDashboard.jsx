import React, { useState } from "react";

function FreelancerDashboard({ user = { name: "Jane Freelancer" }, onLogout = () => {} }) {
  const [activeSection, setActiveSection] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "projects", label: "Browse Projects", icon: "🔍" },
    { id: "bids", label: "My Bids", icon: "📋" },
    { id: "active", label: "Active Projects", icon: "⚡" },
    { id: "messages", label: "Messages", icon: "💬" },
    { id: "earnings", label: "Earnings", icon: "💰" },
    { id: "profile", label: "Profile", icon: "👤" }
  ];

  const stats = [
    { label: "Active Bids", value: "12", change: "+3", icon: "📋", color: "emerald" },
    { label: "Won Projects", value: "8", change: "+2", icon: "🏆", color: "blue" },
    { label: "This Month Earnings", value: "$3,450", change: "+15%", icon: "💰", color: "green" },
    { label: "Success Rate", value: "85%", change: "+5%", icon: "📈", color: "purple" }
  ];

  const recentProjects = [
    { title: "E-commerce Website", client: "Tech Startup Inc", budget: "$2,500", deadline: "5 days", status: "active", type: "development" },
    { title: "Logo Design", client: "Small Business Co", budget: "$300", deadline: "2 days", status: "pending", type: "design" },
    { title: "Content Writing", client: "Marketing Agency", budget: "$800", deadline: "1 week", status: "bidding", type: "writing" },
    { title: "Mobile App UI", client: "FinTech Startup", budget: "$1,200", deadline: "3 days", status: "completed", type: "design" }
  ];

  const messages = [
    { from: "Tech Startup Inc", preview: "Great work on the homepage design...", time: "2m ago", unread: true },
    { from: "Small Business Co", preview: "Can we schedule a call to discuss...", time: "1h ago", unread: true },
    { from: "Marketing Agency", preview: "The content looks perfect, thank you!", time: "3h ago", unread: false },
    { from: "FinTech Startup", preview: "Payment has been released...", time: "1d ago", unread: false }
  ];

  const getColorClasses = (color) => {
    const colors = {
      emerald: { bg: "from-emerald-500 to-green-600", light: "bg-emerald-100", text: "text-emerald-600" },
      blue: { bg: "from-blue-500 to-cyan-600", light: "bg-blue-100", text: "text-blue-600" },
      green: { bg: "from-green-500 to-emerald-600", light: "bg-green-100", text: "text-green-600" },
      purple: { bg: "from-purple-500 to-indigo-600", light: "bg-purple-100", text: "text-purple-600" }
    };
    return colors[color] || colors.emerald;
  };

  const getStatusColor = (status) => {
    const colors = {
      active: "bg-green-500/20 text-green-400 border-green-500/30",
      pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      bidding: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      completed: "bg-gray-500/20 text-gray-400 border-gray-500/30"
    };
    return colors[status] || colors.pending;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-900 to-teal-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-10 w-48 h-48 bg-green-500/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-white/10 backdrop-blur-xl border-r border-white/20">
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">💼</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Freelancer Hub</h1>
                <p className="text-sm text-white/60">Your Creative Space</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    activeSection === item.id
                      ? "bg-white/20 text-white shadow-lg"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* User Profile */}
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/20">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full flex items-center justify-center">
                <span className="text-lg">👤</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{user.name}</p>
                <p className="text-white/60 text-xs">Freelancer</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="w-full bg-red-500/20 text-red-300 border border-red-500/30 px-4 py-2 rounded-lg hover:bg-red-500/30 transition duration-200 flex items-center justify-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user.name}</h1>
                  <p className="text-white/70">Ready to take on some amazing projects today?</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                    <div className="text-white/60 text-xs">Profile Completion</div>
                    <div className="text-white text-sm font-medium">92%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const colors = getColorClasses(stat.color);
                return (
                  <div key={index} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${colors.bg} rounded-xl flex items-center justify-center shadow-lg`}>
                        <span className="text-2xl">{stat.icon}</span>
                      </div>
                      <div className="text-green-400 text-sm font-medium">
                        {stat.change}
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-white/60 text-sm">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Content based on active section */}
            {activeSection === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Projects */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">Recent Projects</h3>
                  <div className="space-y-4">
                    {recentProjects.map((project, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          project.type === 'development' ? 'bg-blue-500/20 text-blue-400' :
                          project.type === 'design' ? 'bg-purple-500/20 text-purple-400' :
                          'bg-green-500/20 text-green-400'
                        }`}>
                          {project.type === 'development' ? '💻' : project.type === 'design' ? '🎨' : '✍️'}
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{project.title}</p>
                          <p className="text-white/60 text-sm">{project.client} • {project.budget}</p>
                        </div>
                        <div className="text-right">
                          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                            {project.status}
                          </div>
                          <div className="text-white/40 text-xs mt-1">{project.deadline}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Messages */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">Recent Messages</h3>
                  <div className="space-y-4">
                    {messages.map((message, index) => (
                      <div key={index} className={`flex items-center space-x-4 p-4 rounded-xl ${message.unread ? 'bg-emerald-500/10' : 'bg-white/5'}`}>
                        <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full flex items-center justify-center">
                          <span className="text-lg">💬</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{message.from}</p>
                          <p className="text-white/60 text-sm truncate">{message.preview}</p>
                        </div>
                        <div className="text-right">
                          {message.unread && (
                            <div className="w-2 h-2 bg-emerald-400 rounded-full mb-1"></div>
                          )}
                          <div className="text-white/40 text-xs">{message.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Quick Actions for Overview */}
            {activeSection === "overview" && (
              <div className="mt-8">
                <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <button className="bg-gradient-to-r from-emerald-500 to-green-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left">
                    <div className="text-3xl mb-3">🔍</div>
                    <div className="font-semibold text-lg">Browse Projects</div>
                    <div className="text-sm opacity-80">Find new opportunities</div>
                  </button>
                  <button className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left">
                    <div className="text-3xl mb-3">📋</div>
                    <div className="font-semibold text-lg">Submit Proposal</div>
                    <div className="text-sm opacity-80">Apply to projects</div>
                  </button>
                  <button className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left">
                    <div className="text-3xl mb-3">👤</div>
                    <div className="font-semibold text-lg">Update Profile</div>
                    <div className="text-sm opacity-80">Enhance your visibility</div>
                  </button>
                </div>
              </div>
            )}

            {/* Other sections would render different content */}
            {activeSection !== "overview" && (
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h3 className="text-2xl font-bold text-white mb-4 capitalize">{activeSection} Section</h3>
                <p className="text-white/70">This section is under development. Select different menu items to see the overview.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Demo wrapper
function App() {
  const [user] = useState({ name: "Jane Freelancer" });

  const handleLogout = () => {
    alert("Logout clicked - would redirect to login page");
  };

  return (
    <FreelancerDashboard user={user} onLogout={handleLogout} />
  );
}

export default App;