import React, { useEffect, useState } from "react";
import "../Css/Loader.css";

const Loader = () => {
  const [showLogo, setShowLogo] = useState(false);
  const [hideLoader, setHideLoader] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowLogo(true), 2000); // show logo after 2s
    const timer2 = setTimeout(() => setHideLoader(true), 6000); // hide after 6s total
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (hideLoader) return null;

  return (
    <div className="loader-container">
      {!showLogo ? (
        <div className="loading-spinner">
          <div className="circle"></div>
          <p>Loading Wellnex...</p>
        </div>
      ) : (
        <div className="logo-fade">
          <img src="./logo.png" alt="Wellnex Logo" />
        </div>
      )}
    </div>
  );
};

export default Loader;
