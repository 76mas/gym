"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Custom glowing pulse SVG marker icon
const createCustomIcon = () =>
  L.divIcon({
    className: "custom-map-pin",
    html: `
      <style>
        @keyframes custom-pulse {
          0% { transform: scale(0.95); opacity: 0.8; }
          50% { transform: scale(1.4); opacity: 0.2; }
          100% { transform: scale(0.95); opacity: 0.8; }
        }
      </style>
      <div style="position: relative; width: 42px; height: 42px; display: flex; align-items: center; justify-content: center;">
        <div style="position: absolute; width: 42px; height: 42px; background-color: rgba(239, 68, 68, 0.45); border-radius: 50%; animation: custom-pulse 2s infinite ease-in-out;"></div>
        <div style="position: relative; width: 30px; height: 30px; background-color: #ef4444; border: 3px solid #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 14px rgba(0,0,0,0.6); z-index: 10;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
      </div>
    `,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
  });

function MapFlyController({ center }) {
  const map = useMap();

  useEffect(() => {
    if (center && center[0] !== undefined && center[1] !== undefined) {
      map.flyTo(center, 15, {
        duration: 1.5,
        easeLinearity: 0.25,
      });
    }
  }, [center, map]);

  return null;
}

export default function BranchMap({ selectedBranch }) {
  if (!selectedBranch || !selectedBranch.lat || !selectedBranch.lng) {
    return null;
  }

  const position = [selectedBranch.lat, selectedBranch.lng];
  const customIcon = createCustomIcon();

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#121212] z-0 isolate">
      <MapContainer
        center={position}
        zoom={705}
        scrollWheelZoom={false}
        zoomControl={false}
        attributionControl={false}
        className="w-full h-full z-0"
        style={{
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      >
        {/* <TileLayer
  attribution='&copy; <a href="https://carto.com/">CARTO</a>'
  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
/> */}

        <TileLayer
          attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
        <Marker position={position} icon={customIcon}>
          {selectedBranch.gymName && (
            <Popup>
              <div className="font-bold  shop-font text-sm! text-black p-1 text-right">
                {selectedBranch.gymName}
              </div>
            </Popup>
          )}
        </Marker>
        <MapFlyController center={position} />
      </MapContainer>
    </div>
  );
}
