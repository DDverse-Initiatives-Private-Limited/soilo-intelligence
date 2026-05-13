'use client';

import { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { Field } from '@/lib/store';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

interface Tooltip { name: string; city: string; country: string; health: number; tested: string; }

interface WorldMapProps {
  fields: Field[];
}

export function WorldMap({ fields }: WorldMapProps) {
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const markers = fields.filter(f => f.lat && f.lng);
  const isEmpty = markers.length === 0;

  const healthColor = (h: number) =>
    h >= 80 ? '#4ADE80' : h >= 65 ? '#EAB308' : '#EF4444';

  return (
    <div className="relative w-full" style={{ aspectRatio: '16/7', borderRadius: 12, overflow: 'hidden', background: '#0c1410', border: '1px solid var(--border)' }}>
      <ComposableMap
        projection="geoNaturalEarth1"
        style={{ width: '100%', height: '100%', display: 'block' }}
        projectionConfig={{ scale: 147 }}>
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map(geo => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#1A231A"
                stroke="#1F2E1F"
                strokeWidth={0.5}
                style={{ default: { outline: 'none' }, hover: { outline: 'none' }, pressed: { outline: 'none' } }}
              />
            ))
          }
        </Geographies>

        {markers.map(f => (
          <Marker
            key={f.id}
            coordinates={[f.lng, f.lat]}
            onMouseEnter={(e: React.MouseEvent) => {
              const rect = (e.currentTarget as SVGGElement).closest('svg')!.getBoundingClientRect();
              const svgEl = e.currentTarget as SVGGElement;
              const svgRect = svgEl.getBoundingClientRect();
              setTooltipPos({ x: svgRect.left - rect.left + 10, y: svgRect.top - rect.top - 10 });
              setTooltip({ name: f.name, city: f.city, country: f.country, health: f.health, tested: f.tested });
            }}
            onMouseLeave={() => setTooltip(null)}>
            <circle r={4} fill={healthColor(f.health)} stroke="#0c1410" strokeWidth={1.5}
                    style={{ cursor: 'pointer' }} />
            <circle r={8} fill={healthColor(f.health)} opacity={0.25}
                    style={{ animation: 'pulse-dot 2s infinite' }} />
          </Marker>
        ))}
      </ComposableMap>

      {/* Tooltip */}
      {tooltip && (
        <div style={{
          position: 'absolute',
          left: tooltipPos.x, top: tooltipPos.y,
          transform: 'translate(-50%, -100%)',
          background: 'var(--bg-2)', border: '1px solid var(--border)',
          borderRadius: 8, padding: '8px 12px', fontSize: 12,
          whiteSpace: 'nowrap', zIndex: 40,
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          pointerEvents: 'none',
        }}>
          <div style={{ fontWeight: 700, color: 'var(--text-1)', marginBottom: 2 }}>{tooltip.name}</div>
          <div style={{ color: 'var(--text-mute)' }}>{tooltip.city}, {tooltip.country}</div>
          <div style={{ color: 'var(--text-3)', marginTop: 2 }}>
            Health: <span style={{ color: healthColor(tooltip.health), fontWeight: 600 }}>{tooltip.health}</span>
            &nbsp;· Last: {tooltip.tested}
          </div>
        </div>
      )}

      {/* Header overlay */}
      <div style={{ position: 'absolute', top: 12, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pointerEvents: 'none' }}>
        <div>
          <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-mute)' }}>Test Locations</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-1)' }}>World</div>
        </div>
        {!isEmpty && (
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, color: 'var(--text-mute)' }}>Active Fields</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-1)' }}>{markers.length}</div>
          </div>
        )}
      </div>

      {/* Empty state overlay */}
      {isEmpty && (
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: 8, pointerEvents: 'none',
        }}>
          <div style={{ fontSize: 13, color: 'var(--text-mute)', textAlign: 'center' }}>
            No test locations yet.<br />Add fields with GPS coordinates to see them here.
          </div>
        </div>
      )}

      {/* Legend */}
      {!isEmpty && (
        <div style={{
          position: 'absolute', bottom: 12, left: 16,
          display: 'flex', alignItems: 'center', gap: 12,
          background: 'rgba(10,15,10,0.65)', border: '1px solid var(--border)',
          borderRadius: 8, padding: '5px 10px',
        }}>
          {([ ['#4ADE80', 'Healthy (≥80)'], ['#EAB308', 'Moderate (65–79)'], ['#EF4444', 'Attention (<65)'] ] as const).map(([c, l]) => (
              <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: 'var(--text-2)' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: c, display: 'inline-block' }} />
                {l}
              </span>
            ))}
        </div>
      )}
    </div>
  );
}
