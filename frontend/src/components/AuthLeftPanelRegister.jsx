import React from "react";

const AuthLeftPanelRegister = () => {
  return (
    <div className="hidden lg:flex flex-col justify-center px-12 w-full bg-slate-900 relative overflow-hidden">

      {/* Background Image */}
      <img
        src="/images/isaac-quesada-DMcNqigMn1c-unsplash.jpg"
        alt="Mother and baby healthcare"
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900/90" />

      {/* Foreground content */}
      <div className="relative z-10 max-w-lg">
        <img
          src="/images/isaac-quesada-DMcNqigMn1c-unsplash.jpg"
          alt="Mother and child"
          className="rounded-2xl shadow-xl w-full object-cover border border-slate-800"
        />

        <div className="mt-6">
          <h2 className="text-3xl font-bold text-white">
            Caring for You & Your Child
          </h2>
          <p className="text-slate-300 mt-3 leading-relaxed">
            Securely manage immunizations, pre-pregnancy checkups, and track
            every milestone — all in one unified platform.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLeftPanelRegister;
