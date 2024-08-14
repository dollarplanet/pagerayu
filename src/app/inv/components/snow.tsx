"use client";

import {useEffect, useState} from "react";
import {initParticlesEngine, Particles} from "@tsparticles/react";
import {loadSnowPreset} from "@tsparticles/preset-snow";

export default function() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (tss) => {
      await loadSnowPreset(tss);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if(!init) return null;

  return (
    <Particles id="tsparticles" options={{
      particles: {
        number: {
          value: 100,
        },
        move: {
          direction: "none",
          enable: true,
          random: true,
          straight: false,
          speed: {min: 0.2, max: 1},
        },
        color: {
          value: "#fff",
        },
        opacity: {
          value: {min: 0.1, max: 0.5},
        },
        size: {
          value: {min: 0.5, max: 3},
          animation: {
            enable: true,
            speed: {min: 1, max: 2},
          }
        },
      },
    }} />
  );
}