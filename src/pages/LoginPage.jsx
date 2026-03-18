import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Car, Shield, Users, ChevronRight } from 'lucide-react';

const roles = [
  { role: 'Sales Executive', icon: Users, description: 'Manage leads, create deals, track sales performance', color: 'from-blue-500 to-blue-600' },
  { role: 'Finance Manager', icon: Shield, description: 'Handle F&I products, approve loans, manage deals', color: 'from-purple-500 to-purple-600' },
  { role: 'Service Advisor', icon: Car, description: 'Schedule services, manage parts, technician allocation', color: 'from-emerald-500 to-emerald-600' },
  { role: 'Admin', icon: Shield, description: 'Full access to all system modules and analytics', color: 'from-amber-500 to-amber-600' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);

  const handleLogin = () => {
    if (selectedRole) {
      login(selectedRole);
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 mb-4 shadow-lg shadow-blue-500/25">
            <Car className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">AutoDMS</h1>
          <p className="text-slate-400">Dealer Management System</p>
        </div>

        {/* Role Cards */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <h2 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider">Select Your Role</h2>
          <div className="space-y-3">
            {roles.map(({ role, icon: Icon, description, color }) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left group ${
                  selectedRole === role
                    ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/10'
                    : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                }`}
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm">{role}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{description}</p>
                </div>
                <ChevronRight className={`w-4 h-4 transition-colors ${selectedRole === role ? 'text-blue-400' : 'text-slate-600'}`} />
              </button>
            ))}
          </div>

          <button
            onClick={handleLogin}
            disabled={!selectedRole}
            className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30"
          >
            Sign In as {selectedRole || '...'}
          </button>
        </div>

        <p className="text-center text-slate-500 text-xs mt-6">This is a simulated login — no real authentication</p>
      </div>
    </div>
  );
}
