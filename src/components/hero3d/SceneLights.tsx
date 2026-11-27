import React from 'react';

export const SceneLights: React.FC = () => {
  return (
    <>
      {/* Soft atmospheric ambient light */}
      <ambientLight intensity={0.7} color="#0b1728" />

      {/* Main key light for specular highlights on glass and crystal */}
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#e0f2fe" />

      {/* Signature Cyan Point Light - Top Left */}
      <pointLight
        position={[-3.5, 2.5, 3]}
        intensity={3.8}
        distance={12}
        decay={2}
        color="#00f0ff"
      />

      {/* Signature Emerald Point Light - Bottom Right */}
      <pointLight
        position={[3.5, -2.5, 2.5]}
        intensity={3.2}
        distance={10}
        decay={2}
        color="#10b981"
      />

      {/* Subtle Rim / Backlight for atmospheric depth */}
      <pointLight
        position={[0, 3, -4]}
        intensity={2.2}
        distance={10}
        decay={2}
        color="#0284c7"
      />
    </>
  );
};

