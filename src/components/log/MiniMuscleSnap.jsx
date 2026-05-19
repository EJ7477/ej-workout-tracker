import { Component } from 'react';
import Model from 'react-body-highlighter';
import { MUSCLE_MAP } from '../../data/muscleMap';

class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() { return this.state.hasError ? null : this.props.children; }
}

function MiniMuscleSnapInner({ exerciseName, accentColor }) {
  const map = MUSCLE_MAP[exerciseName];
  if (!map) return null;

  const accent = accentColor || '#E24B4A';
  const highlightedColors = [accent + '55', accent];

  const data = [];
  if (map.primary.length) data.push({ name: 'primary', muscles: map.primary, frequency: 2 });
  if (map.secondary.length) data.push({ name: 'secondary', muscles: map.secondary, frequency: 1 });
  if (!data.length) return null;

  const style = { width: 36, height: 72 };
  const svgStyle = { width: '100%', height: '100%' };

  return (
    <div style={{ display: 'flex', gap: 2, alignItems: 'center', flexShrink: 0 }}>
      <div style={style}>
        <Model data={data} highlightedColors={highlightedColors} type="anterior" style={svgStyle} />
      </div>
      <div style={style}>
        <Model data={data} highlightedColors={highlightedColors} type="posterior" style={svgStyle} />
      </div>
    </div>
  );
}

export default function MiniMuscleSnap(props) {
  return (
    <ErrorBoundary>
      <MiniMuscleSnapInner {...props} />
    </ErrorBoundary>
  );
}
