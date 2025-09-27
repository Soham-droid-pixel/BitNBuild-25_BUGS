import React, { useState } from "react";

function AdminDashboard({ user = { name: "Admin User" }, onLogout = () => {} }) {
  const [activeSection, setActiveSection] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "users", label: "User Management", icon: "👥" },
    { id: "projects", label: "Project Oversight", icon: "📋" },
    { id: "disputes", label: "Dispute Resolution", icon: "⚖️" },
    { id: "analytics", label: "Analytics", icon: "📈" },
    { id: "settings", label: "Settings", icon: "⚙️" }
  ];

  const stats = [
    { label: "Total Users", value: "1,234", change: "+12%", icon: "👥", color: "blue" },
    { label: "Active Projects", value: "89", change: "+5%", icon: "📋", color: "green" },
    { label: "Pending Disputes", value: "3", change: "-2", icon: "⚖️", color: "yellow" },
    { label: "Monthly Revenue", value: "$12.5K", change: "+18%", icon: "💰", color: "purple" }
  ];

  const recentActivities = [
    { action: "New user registered", user: "john.doe@example.com", time: "2 minutes ago", type: "user" },
    { action: "Project completed", project: "Website Redesign", time: "15 minutes ago", type: "project" },
    { action: "Dispute resolved", case: "Payment Issue #1234", time: "1 hour ago", type: "dispute" },
    { action: "New freelancer verified", user: "jane.designer@example.com", time: "2 hours ago", type: "user" }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: { bg: "from-blue-500 to-cyan-600", light: "bg-blue-100", text: "text-blue-600", border: "border-blue-200" },
      green: { bg: "from-emerald-500 to-green-600", light: "bg-green-100", text: "text-green-600", border: "border-green-200" },
      yellow: { bg: "from-yellow-500 to-orange-600", light: "bg-yellow-100", text: "text-yellow-600", border: "border-yellow-200" },
      purple: { bg: "from-purple-500 to-indigo-600", light: "bg-purple-100", text: "text-purple-600", border: "border-purple-200" }
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-10 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-white/10 backdrop-blur-xl border-r border-white/20">
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">👑</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Admin Portal</h1>
                <p className="text-sm text-white/60">Platform Management</p>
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
              <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-lg">👤</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{user.name}</p>
                <p className="text-white/60 text-xs">Administrator</p>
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
                  <p className="text-white/70">Here's what's happening with your platform today</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                    <div className="text-white/60 text-xs">Last updated</div>
                    <div className="text-white text-sm font-medium">Just now</div>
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
                {/* Recent Activity */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          activity.type === 'user' ? 'bg-blue-500/20 text-blue-400' :
                          activity.type === 'project' ? 'bg-green-500/20 text-green-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {activity.type === 'user' ? '👤' : activity.type === 'project' ? '📋' : '⚖️'}
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{activity.action}</p>
                          <p className="text-white/60 text-sm">{activity.user || activity.project || activity.case}</p>
                        </div>
                        <div className="text-white/40 text-xs">{activity.time}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                  <div className="space-y-4">
                    <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3">
                      <span className="text-2xl">👥</span>
                      <div className="text-left">
                        <div className="font-semibold">Manage Users</div>
                        <div className="text-sm opacity-80">View and edit user accounts</div>
                      </div>
                    </button>
                    <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3">
                      <span className="text-2xl">📋</span>
                      <div className="text-left">
                        <div className="font-semibold">Review Projects</div>
                        <div className="text-sm opacity-80">Monitor project progress</div>
                      </div>
                    </button>
                    <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 text-white p-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3">
                      <span className="text-2xl">⚖️</span>
                      <div className="text-left">
                        <div className="font-semibold">Handle Disputes</div>
                        <div className="text-sm opacity-80">Resolve platform conflicts</div>
                      </div>
                    </button>
                    <button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3">
                      <span className="text-2xl">📊</span>
                      <div className="text-left">
                        <div className="font-semibold">View Analytics</div>
                        <div className="text-sm opacity-80">Platform performance insights</div>
                      </div>
                    </button>
                  </div>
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
  const [user] = useState({ name: "Admin User" });

  const handleLogout = () => {
    alert("Logout clicked - would redirect to login page");
  };

  return (
    <AdminDashboard user={user} onLogout={handleLogout} />
  );
}

export default App;