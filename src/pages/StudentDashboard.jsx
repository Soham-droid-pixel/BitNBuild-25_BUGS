import React, { useState } from "react";

function StudentDashboard({ user = { name: "John Student" }, onLogout = () => {} }) {
  const [activeSection, setActiveSection] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "post", label: "Post Project", icon: "📝" },
    { id: "projects", label: "My Projects", icon: "📋" },
    { id: "proposals", label: "Proposals", icon: "📄" },
    { id: "messages", label: "Messages", icon: "💬" },
    { id: "payments", label: "Payments", icon: "💳" },
    { id: "reviews", label: "Reviews", icon: "⭐" }
  ];

  const stats = [
    { label: "Active Projects", value: "5", change: "+2", icon: "📋", color: "blue" },
    { label: "Total Proposals", value: "23", change: "+7", icon: "📄", color: "cyan" },
    { label: "Completed Projects", value: "12", change: "+3", icon: "✅", color: "green" },
    { label: "Total Spent", value: "$8,400", change: "+$1.2K", icon: "💰", color: "purple" }
  ];

  const myProjects = [
    { title: "E-commerce Website Development", status: "in_progress", freelancer: "Alex Developer", budget: "$2,800", progress: 75, category: "development" },
    { title: "Brand Logo Design", status: "review", freelancer: "Sarah Designer", budget: "$450", progress: 100, category: "design" },
    { title: "Content Writing for Blog", status: "active", freelancer: "Mike Writer", budget: "$600", progress: 30, category: "writing" },
    { title: "Mobile App Prototype", status: "completed", freelancer: "Emma Designer", budget: "$1,200", progress: 100, category: "design" }
  ];

  const recentProposals = [
    { project: "WordPress Plugin Development", freelancer: "John Coder", proposal: "$800", rating: 4.9, submitted: "2h ago" },
    { project: "Social Media Graphics", freelancer: "Lisa Artist", proposal: "$350", rating: 4.8, submitted: "5h ago" },
    { project: "SEO Optimization", freelancer: "Mark SEO", proposal: "$600", rating: 4.7, submitted: "1d ago" },
    { project: "Video Editing", freelancer: "Tom Editor", proposal: "$450", rating: 4.9, submitted: "2d ago" }
  ];

  const messages = [
    { from: "Alex Developer", preview: "I've completed the homepage design...", time: "10m ago", unread: true, project: "E-commerce Website" },
    { from: "Sarah Designer", preview: "Please review the latest logo variations", time: "1h ago", unread: true, project: "Brand Logo" },
    { from: "Mike Writer", preview: "First draft of the blog posts ready", time: "3h ago", unread: false, project: "Content Writing" },
    { from: "Emma Designer", preview: "Final files delivered successfully", time: "1d ago", unread: false, project: "Mobile App" }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: { bg: "from-blue-500 to-cyan-600", light: "bg-blue-100", text: "text-blue-600" },
      cyan: { bg: "from-cyan-500 to-blue-600", light: "bg-cyan-100", text: "text-cyan-600" },
      green: { bg: "from-green-500 to-emerald-600", light: "bg-green-100", text: "text-green-600" },
      purple: { bg: "from-purple-500 to-indigo-600", light: "bg-purple-100", text: "text-purple-600" }
    };
    return colors[color] || colors.blue;
  };

  const getStatusColor = (status) => {
    const colors = {
      in_progress: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      review: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      active: "bg-green-500/20 text-green-400 border-green-500/30",
      completed: "bg-gray-500/20 text-gray-400 border-gray-500/30"
    };
    return colors[status] || colors.active;
  };

  const getStatusLabel = (status) => {
    const labels = {
      in_progress: "In Progress",
      review: "In Review",
      active: "Active",
      completed: "Completed"
    };
    return labels[status] || status;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-cyan-900 to-teal-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-10 w-48 h-48 bg-cyan-500/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-white/10 backdrop-blur-xl border-r border-white/20">
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Student Hub</h1>
                <p className="text-sm text-white/60">Project Management</p>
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
              <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
                <span className="text-lg">👤</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{user.name}</p>
                <p className="text-white/60 text-xs">Student</p>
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
                  <p className="text-white/70">Let's manage your projects and find amazing talent</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                    <div className="text-white/60 text-xs">Account Balance</div>
                    <div className="text-white text-sm font-medium">$2,450</div>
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
                {/* My Projects */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">My Projects</h3>
                  <div className="space-y-4">
                    {myProjects.map((project, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          project.category === 'development' ? 'bg-blue-500/20 text-blue-400' :
                          project.category === 'design' ? 'bg-purple-500/20 text-purple-400' :
                          'bg-green-500/20 text-green-400'
                        }`}>
                          {project.category === 'development' ? '💻' : project.category === 'design' ? '🎨' : '✍️'}
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{project.title}</p>
                          <p className="text-white/60 text-sm">{project.freelancer} • {project.budget}</p>
                          <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                            {getStatusLabel(project.status)}
                          </div>
                          <div className="text-white/40 text-xs mt-1">{project.progress}% done</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Proposals */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">Recent Proposals</h3>
                  <div className="space-y-4">
                    {recentProposals.map((proposal, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                        <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full flex items-center justify-center">
                          <span className="text-lg">📄</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{proposal.freelancer}</p>
                          <p className="text-white/60 text-sm">{proposal.project}</p>
                          <div className="flex items-center mt-1">
                            <span className="text-yellow-400 text-xs mr-1">⭐</span>
                            <span className="text-white/60 text-xs">{proposal.rating}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-medium">{proposal.proposal}</div>
                          <div className="text-white/40 text-xs">{proposal.submitted}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Messages Section for Overview */}
            {activeSection === "overview" && (
              <div className="mt-8 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-6">Recent Messages</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {messages.map((message, index) => (
                    <div key={index} className={`flex items-center space-x-4 p-4 rounded-xl ${message.unread ? 'bg-blue-500/10' : 'bg-white/5'}`}>
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
                        <span className="text-lg">💬</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium">{message.from}</p>
                        <p className="text-white/60 text-sm truncate">{message.preview}</p>
                        <p className="text-blue-400 text-xs">{message.project}</p>
                      </div>
                      <div className="text-right">
                        {message.unread && (
                          <div className="w-2 h-2 bg-blue-400 rounded-full mb-1"></div>
                        )}
                        <div className="text-white/40 text-xs">{message.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions for Overview */}
            {activeSection === "overview" && (
              <div className="mt-8">
                <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <button className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left">
                    <div className="text-3xl mb-3">📝</div>
                    <div className="font-semibold text-lg">Post New Project</div>
                    <div className="text-sm opacity-80">Find the perfect freelancer</div>
                  </button>
                  <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left">
                    <div className="text-3xl mb-3">📋</div>
                    <div className="font-semibold text-lg">Manage Projects</div>
                    <div className="text-sm opacity-80">Track progress and deliverables</div>
                  </button>
                  <button className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left">
                    <div className="text-3xl mb-3">💬</div>
                    <div className="font-semibold text-lg">View Messages</div>
                    <div className="text-sm opacity-80">Communicate with freelancers</div>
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
  const [user] = useState({ name: "John Student" });

  const handleLogout = () => {
    alert("Logout clicked - would redirect to login page");
  };

  return (
    <StudentDashboard user={user} onLogout={handleLogout} />
  );
}

export default App;