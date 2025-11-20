import React from "react";
import { Shield, Calendar, Activity } from "lucide-react";

const AuthLeftPanelLogin = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Health Records",
      desc: "Encrypted storage for all appointments & immunization history.",
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      desc: "Instant updates on approvals and appointment reminders.",
    },
    {
      icon: Activity,
      title: "Track Progress",
      desc: "Monitor vaccination milestones effortlessly.",
    },
  ];

  return (
    <div className="hidden lg:flex flex-col justify-center px-12 w-1/2 bg-slate-900 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-transparent blur-3xl opacity-30" />

      <div className="relative z-10">
        <h2 className="text-3xl font-bold text-white mb-6">Welcome Back</h2>

        <p className="text-slate-300 mb-10 max-w-md">
          Continue your healthcare journey with secure, reliable access to your records.
        </p>

        <div className="space-y-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="flex items-start gap-4">
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <Icon className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <p className="text-white font-semibold">{f.title}</p>
                  <p className="text-slate-400 text-sm">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AuthLeftPanelLogin;
