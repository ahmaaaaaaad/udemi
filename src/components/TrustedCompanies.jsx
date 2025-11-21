// src/components/TrustedCompanies.jsx
import React from "react";
import companies from "../data/companies";

export default function TrustedCompanies() {
  return (
    <div className="trusted">
      <h2>Trusted by over 14,000 companies</h2>
      <div className="trusted-logos">
        {companies.map((company) => (
          <img key={company.id} src={company.logo} alt={company.name} />
        ))}
      </div>
    </div>
  );
}
