'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Icono personalizado en SVG negro
const blackMarkerIcon = `data:image/svg+xml;base64,${btoa(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" fill="black" stroke="white" stroke-width="1.5">
    <path d="M12 0C7.031 0 3 4.031 3 9c0 6.75 9 18 9 18s9-11.25 9-18c0-4.969-4.031-9-9-9zm0 12.5c-1.933 0-3.5-1.567-3.5-3.5S10.067 5.5 12 5.5s3.5 1.567 3.5 3.5-1.567 3.5-3.5 3.5z"/>
  </svg>
`)}`;

const icon = L.icon({
  iconUrl: blackMarkerIcon,
  iconSize: [30, 45],
  iconAnchor: [15, 45],
  popupAnchor: [0, -45],
});

export function StadiumMap() {
  // Coordenadas exactas del Campo Municipal 25 de Septiembre en Rubí
  const position: [number, number] = [41.484454462321025, 2.040344317627171];

  useEffect(() => {
    // Fix para asegurar que Leaflet se cargue correctamente en el cliente
    delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });
  }, []);

  return (
    <>
      <div className="w-full h-[160px] rounded-none overflow-hidden border border-white/10">
        <MapContainer
          center={position}
          zoom={16}
          scrollWheelZoom={false}
          className="h-full w-full grayscale-map"
          style={{ background: '#0a0a0a' }}
          zoomControl={false}
        >
          <TileLayer
            attribution='Tiles &copy; <a href="https://www.esri.com/">Esri</a>'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
            maxZoom={16}
          />
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
            maxZoom={16}
          />
          <Marker position={position} icon={icon}>
            <Popup maxWidth={140} minWidth={120} closeButton={false}>
              <div style={{ fontSize: '10px', padding: '2px' }}>
                <strong style={{ display: 'block', marginBottom: '2px' }}>Camp. 25 de Septiembre</strong>
                <span style={{ color: '#666' }}>C/ del Penedès, 18</span>
                <br />
                <span style={{ color: '#666' }}>08191 Rubí</span>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      <style jsx global>{`
        .grayscale-map {
          z-index: 0 !important;
        }
        .grayscale-map .leaflet-tile-pane {
          filter: brightness(0.95) contrast(1.05);
        }
        .grayscale-map .leaflet-control-attribution {
          background: rgba(0, 0, 0, 0.8) !important;
          color: rgba(255, 255, 255, 0.6) !important;
        }
        .grayscale-map .leaflet-control-attribution a {
          color: rgba(255, 255, 255, 0.8) !important;
        }
        .grayscale-map .leaflet-pane {
          z-index: 0 !important;
        }
        .grayscale-map .leaflet-popup-pane {
          z-index: 10 !important;
        }
      `}</style>
    </>
  );
}
