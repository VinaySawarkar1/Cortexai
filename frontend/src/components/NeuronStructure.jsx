import React from 'react';

const NeuronStructure = ({ className = "" }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Enhanced animated neuron network */}
      <svg className="w-full h-full opacity-60" viewBox="0 0 100% 100%" preserveAspectRatio="none">
        {/* Main neuron nodes - Layer 1 */}
        <circle cx="8%" cy="15%" r="12" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="8;16;8" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 8,-5; 0,0" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="25%" cy="10%" r="10" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="6;14;6" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.5s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -5,6; 0,0" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="45%" cy="18%" r="11" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="7;15;7" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="1.8s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 6,3; 0,0" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="65%" cy="12%" r="9" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="5;13;5" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.2s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -3,-6; 0,0" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="85%" cy="17%" r="10" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="6;14;6" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.8s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 4,4; 0,0" dur="4.1s" repeatCount="indefinite" />
        </circle>
        <circle cx="95%" cy="11%" r="11" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="7;15;7" dur="2.1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2.1s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -6,2; 0,0" dur="3.7s" repeatCount="indefinite" />
        </circle>

        {/* Layer 2 nodes */}
        <circle cx="15%" cy="31%" r="9" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="5;13;5" dur="2.3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.3s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 3,-3; 0,0" dur="3.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="35%" cy="27%" r="10" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="6;14;6" dur="2.7s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.7s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -4,4; 0,0" dur="2.9s" repeatCount="indefinite" />
        </circle>
        <circle cx="55%" cy="35%" r="8" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="4;12;4" dur="2.1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2.1s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 5,-2; 0,0" dur="3.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="75%" cy="30%" r="9" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="5;13;5" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.5s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -3,5; 0,0" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="95%" cy="32%" r="10" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="6;14;6" dur="2.9s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.9s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 4,-3; 0,0" dur="4.2s" repeatCount="indefinite" />
        </circle>

        {/* Layer 3 nodes */}
        <circle cx="20%" cy="47%" r="8" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="4;12;4" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.4s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 2,4; 0,0" dur="3.1s" repeatCount="indefinite" />
        </circle>
        <circle cx="40%" cy="43%" r="9" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="5;13;5" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.6s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -5,2; 0,0" dur="3.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="60%" cy="52%" r="10" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="6;14;6" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2.2s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 3,-4; 0,0" dur="2.7s" repeatCount="indefinite" />
        </circle>
        <circle cx="80%" cy="47%" r="8" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="4;12;4" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.8s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -2,3; 0,0" dur="3.9s" repeatCount="indefinite" />
        </circle>
        <circle cx="100%" cy="50%" r="9" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="5;13;5" dur="2.3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.3s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 4,2; 0,0" dur="3.3s" repeatCount="indefinite" />
        </circle>

        {/* Layer 4 nodes */}
        <circle cx="12%" cy="65%" r="7" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="3;11;3" dur="2.1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.1s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 3,3; 0,0" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="32%" cy="60%" r="8" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="4;12;4" dur="2.7s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.7s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -4,-2; 0,0" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="52%" cy="67%" r="9" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="5;13;5" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2.4s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 2,-3; 0,0" dur="3.7s" repeatCount="indefinite" />
        </circle>
        <circle cx="72%" cy="62%" r="7" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="3;11;3" dur="2.9s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.9s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -3,4; 0,0" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="92%" cy="65%" r="8" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="4;12;4" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.2s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 4,-2; 0,0" dur="3.8s" repeatCount="indefinite" />
        </circle>

        {/* Layer 5 nodes */}
        <circle cx="18%" cy="81%" r="6" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="3;10;3" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.5s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 2,3; 0,0" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="38%" cy="77%" r="7" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="3;11;3" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.8s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -3,2; 0,0" dur="2.9s" repeatCount="indefinite" />
        </circle>
        <circle cx="58%" cy="85%" r="8" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="4;12;4" dur="2.3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2.3s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 3,-2; 0,0" dur="3.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="78%" cy="80%" r="6" fill="#1e293b" className="animate-pulse">
          <animate attributeName="r" values="3;10;3" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.6s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -2,3; 0,0" dur="3.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="98%" cy="82%" r="7" fill="#0f172a" className="animate-pulse">
          <animate attributeName="r" values="3;11;3" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.4s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 3,2; 0,0" dur="3.1s" repeatCount="indefinite" />
        </circle>

        {/* Additional scattered nodes */}
        <circle cx="30%" cy="6%" r="4" fill="#1e293b" opacity="0.9">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 2,-2; 0,0" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="50%" cy="4%" r="4" fill="#0f172a" opacity="0.9">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2.7s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -2,2; 0,0" dur="3.3s" repeatCount="indefinite" />
        </circle>
        <circle cx="70%" cy="7%" r="4" fill="#1e293b" opacity="0.9">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2.1s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; 2,2; 0,0" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="90%" cy="5%" r="4" fill="#0f172a" opacity="0.9">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0,0; -2,-2; 0,0" dur="3.7s" repeatCount="indefinite" />
        </circle>

        {/* Main connection lines - Layer 1 */}
        <line x1="8%" y1="15%" x2="25%" y2="10%" stroke="#1e293b" strokeWidth="4" opacity="0.8">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
        </line>
        <line x1="25%" y1="10%" x2="45%" y2="18%" stroke="#0f172a" strokeWidth="4" opacity="0.8">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="3.5s" repeatCount="indefinite" />
        </line>
        <line x1="45%" y1="18%" x2="65%" y2="12%" stroke="#1e293b" strokeWidth="4" opacity="0.8">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="2.8s" repeatCount="indefinite" />
        </line>
        <line x1="65%" y1="12%" x2="85%" y2="17%" stroke="#0f172a" strokeWidth="4" opacity="0.8">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="3.2s" repeatCount="indefinite" />
        </line>
        <line x1="85%" y1="17%" x2="95%" y2="11%" stroke="#1e293b" strokeWidth="4" opacity="0.8">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="2.9s" repeatCount="indefinite" />
        </line>

        {/* Cross-layer connections */}
        <line x1="8%" y1="15%" x2="15%" y2="31%" stroke="#0f172a" strokeWidth="3" opacity="0.7">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="3.1s" repeatCount="indefinite" />
        </line>
        <line x1="25%" y1="10%" x2="35%" y2="27%" stroke="#1e293b" strokeWidth="3" opacity="0.7">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="3.3s" repeatCount="indefinite" />
        </line>
        <line x1="45%" y1="18%" x2="55%" y2="35%" stroke="#0f172a" strokeWidth="3" opacity="0.7">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2.7s" repeatCount="indefinite" />
        </line>
        <line x1="65%" y1="12%" x2="75%" y2="30%" stroke="#1e293b" strokeWidth="3" opacity="0.7">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="3.4s" repeatCount="indefinite" />
        </line>
        <line x1="85%" y1="17%" x2="95%" y2="32%" stroke="#0f172a" strokeWidth="3" opacity="0.7">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2.6s" repeatCount="indefinite" />
        </line>

        {/* Layer 2 to Layer 3 connections */}
        <line x1="15%" y1="31%" x2="20%" y2="47%" stroke="#1e293b" strokeWidth="2" opacity="0.6">
          <animate attributeName="opacity" values="0.2;0.8;0.2" dur="3.2s" repeatCount="indefinite" />
        </line>
        <line x1="35%" y1="27%" x2="40%" y2="43%" stroke="#0f172a" strokeWidth="2" opacity="0.6">
          <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2.8s" repeatCount="indefinite" />
        </line>
        <line x1="55%" y1="35%" x2="60%" y2="52%" stroke="#1e293b" strokeWidth="2" opacity="0.6">
          <animate attributeName="opacity" values="0.2;0.8;0.2" dur="3.5s" repeatCount="indefinite" />
        </line>
        <line x1="75%" y1="30%" x2="80%" y2="47%" stroke="#0f172a" strokeWidth="2" opacity="0.6">
          <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2.9s" repeatCount="indefinite" />
        </line>
        <line x1="95%" y1="32%" x2="100%" y2="50%" stroke="#1e293b" strokeWidth="2" opacity="0.6">
          <animate attributeName="opacity" values="0.2;0.8;0.2" dur="3.1s" repeatCount="indefinite" />
        </line>

        {/* Layer 3 to Layer 4 connections */}
        <line x1="20%" y1="47%" x2="12%" y2="65%" stroke="#0f172a" strokeWidth="2" opacity="0.5">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="3.3s" repeatCount="indefinite" />
        </line>
        <line x1="40%" y1="43%" x2="32%" y2="60%" stroke="#1e293b" strokeWidth="2" opacity="0.5">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2.7s" repeatCount="indefinite" />
        </line>
        <line x1="60%" y1="52%" x2="52%" y2="67%" stroke="#0f172a" strokeWidth="2" opacity="0.5">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="3.4s" repeatCount="indefinite" />
        </line>
        <line x1="80%" y1="47%" x2="72%" y2="62%" stroke="#1e293b" strokeWidth="2" opacity="0.5">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2.8s" repeatCount="indefinite" />
        </line>
        <line x1="100%" y1="50%" x2="92%" y2="65%" stroke="#0f172a" strokeWidth="2" opacity="0.5">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="3.2s" repeatCount="indefinite" />
        </line>

        {/* Layer 4 to Layer 5 connections */}
        <line x1="12%" y1="65%" x2="18%" y2="81%" stroke="#1e293b" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3.5s" repeatCount="indefinite" />
        </line>
        <line x1="32%" y1="60%" x2="38%" y2="77%" stroke="#0f172a" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2.9s" repeatCount="indefinite" />
        </line>
        <line x1="52%" y1="67%" x2="58%" y2="85%" stroke="#1e293b" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3.1s" repeatCount="indefinite" />
        </line>
        <line x1="72%" y1="62%" x2="78%" y2="80%" stroke="#0f172a" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2.6s" repeatCount="indefinite" />
        </line>
        <line x1="92%" y1="65%" x2="98%" y2="82%" stroke="#1e293b" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3.3s" repeatCount="indefinite" />
        </line>

        {/* Diagonal connections for more complexity */}
        <line x1="8%" y1="15%" x2="35%" y2="27%" stroke="#0f172a" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="4s" repeatCount="indefinite" />
        </line>
        <line x1="25%" y1="10%" x2="55%" y2="35%" stroke="#1e293b" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3.8s" repeatCount="indefinite" />
        </line>
        <line x1="45%" y1="18%" x2="75%" y2="30%" stroke="#0f172a" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="4.2s" repeatCount="indefinite" />
        </line>
        <line x1="65%" y1="12%" x2="95%" y2="32%" stroke="#1e293b" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3.6s" repeatCount="indefinite" />
        </line>
        <line x1="85%" y1="17%" x2="20%" y2="47%" stroke="#0f172a" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="4.1s" repeatCount="indefinite" />
        </line>

        {/* Additional scattered connections */}
        <line x1="30%" y1="6%" x2="50%" y2="4%" stroke="#1e293b" strokeWidth="1.5" opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2.5s" repeatCount="indefinite" />
        </line>
        <line x1="50%" y1="4%" x2="70%" y2="7%" stroke="#0f172a" strokeWidth="1.5" opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.7;0.3" dur="3s" repeatCount="indefinite" />
        </line>
        <line x1="70%" y1="7%" x2="90%" y2="5%" stroke="#1e293b" strokeWidth="1.5" opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2.7s" repeatCount="indefinite" />
        </line>
      </svg>
    </div>
  );
};

export default NeuronStructure;
