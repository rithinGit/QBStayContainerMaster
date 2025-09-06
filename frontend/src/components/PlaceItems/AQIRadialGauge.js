"use client";

import dynamic from "next/dynamic";

import '@/styles/TheGuageStyle.css';

const GaugeComponent = dynamic(() => import("react-gauge-component"), { ssr: false });

export default function AQIRadialGauge({ aqiValue }) {
  const safeValue = Number(aqiValue) || 0;

  return (
<div className="w-[200px] h-[150px] relative ml-[-36] mt-[-23]">
  <div className="absolute inset-0">

 <GaugeComponent
          type="semicircle"
          value={safeValue}
          minValue={0}
          maxValue={500}
          startAngle={-90}   // left side of semicircle
          endAngle={90}      // right side of semicircle
          arc={{
            colorArray: ["#F1F5F9","#F1F5F9","#E2E8F0","#CAD5E2","#CAD5E2","#CAD5E2"],
            subArcs: [{ limit: 50 }, { limit: 100 },{ limit: 150 },{ limit: 200 },{ limit: 300 }, { limit: 400 }],
            width: 0.45,
            padding: 0.005,
          }}
          pointer={{
            elastic: true,
            color: "#FE9A37",
            length: 0.95,
            width: 15,
          }}
          labels={{
            valueLabel: { formatTextValue: () => "", style: { fill: "transparent" } },
            tickLabels: { ticks: [] }, // remove all tick labels
          }}
        />


  </div>
  </div>
   
  );
}
