import React from "react";

const AuthLayout = ({ title, subtitle, heroTitle, heroText, children, footer }) => {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-hero">
          <div className="auth-hero-icon">🍽️</div>
          <h2 className="auth-hero-title">{heroTitle}</h2>
          <p className="auth-hero-text">{heroText}</p>
        </div>

        <div className="auth-card">
          <div className="auth-card-header">
            <h1 className="auth-title">{title}</h1>
            {subtitle && <p className="auth-subtitle">{subtitle}</p>}
          </div>

          {children}

          {footer && <div className="auth-footer">{footer}</div>}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
