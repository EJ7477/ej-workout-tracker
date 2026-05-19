import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

export default function ProgressChart({ logs, workouts, selectedExercise }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !selectedExercise) return;

    const points = [];
    for (let wk = 1; wk <= 8; wk++) {
      workouts.forEach(w => {
        const entry = logs[`w${wk}:${w.id}`];
        if (entry && entry[selectedExercise]) {
          const vals = entry[selectedExercise].filter(s => s.w).map(s => s.w);
          if (vals.length) points.push({ label: `W${wk}`, val: Math.max(...vals) });
        }
      });
    }

    if (chartRef.current) { chartRef.current.destroy(); chartRef.current = null; }

    if (!points.length) {
      canvasRef.current.style.opacity = '0.3';
      return;
    }
    canvasRef.current.style.opacity = '1';

    const accent = getComputedStyle(document.documentElement).getPropertyValue('--t-accent').trim() || '#E24B4A';

    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels: points.map(p => p.label),
        datasets: [{
          data: points.map(p => p.val),
          borderColor: accent,
          backgroundColor: accent + '22',
          borderWidth: 2,
          pointRadius: 4,
          pointBackgroundColor: accent,
          tension: 0.3,
          fill: true,
        }],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: false, grid: { color: 'rgba(128,128,128,0.1)' }, ticks: { font: { size: 11 }, color: '#888' } },
          x: { grid: { display: false }, ticks: { font: { size: 11 }, color: '#888' } },
        },
      },
    });

    return () => { if (chartRef.current) { chartRef.current.destroy(); chartRef.current = null; } };
  }, [logs, workouts, selectedExercise]);

  return <canvas ref={canvasRef} height={160} />;
}
