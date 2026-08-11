"use client";

import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ── Custom SVG Pin Icons ───────────────────────────────────────────────────

const createCustomPinIcon = (isSelected = false, name = "") => {
  const pinColor = isSelected ? "var(--accent-violet)" : "#ef4444"; // Purple when selected, Red default
  const pulseColor = isSelected
    ? "rgba(168, 85, 247, 0.5)"
    : "rgba(239, 68, 68, 0.45)";
  const size = isSelected ? 48 : 42;

  return L.divIcon({
    className: "custom-gym-branch-pin",
    html: `
      <style>
        @keyframes gym-map-pulse-${isSelected ? "sel" : "def"} {
          0% { transform: scale(0.85); opacity: 0.9; }
          50% { transform: scale(1.5); opacity: 0.15; }
          100% { transform: scale(0.85); opacity: 0.9; }
        }
      </style>
      <div style="position: relative; width: ${size}px; height: ${size}px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
        <!-- Pulsing Ring -->
        <div style="position: absolute; width: ${size}px; height: ${size}px; background-color: ${pulseColor}; border-radius: 50%; animation: gym-map-pulse-${isSelected ? "sel" : "def"} 2s infinite ease-in-out;"></div>
        
        <!-- Main Marker Pin -->
        <div style="position: relative; width: ${size - 12}px; height: ${size - 12}px; background: linear-gradient(135deg, ${pinColor}, #7e22ce); border: 3px solid #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 18px rgba(0,0,0,0.5); z-index: 10; transition: transform 0.2s ease;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

const createCustomPickedPinIcon = () => {
  const pinColor = "#10b981"; // Emerald green for picked location
  const size = 52;

  return L.divIcon({
    className: "custom-gym-branch-picked-pin",
    html: `
      <style>
        @keyframes gym-map-pulse-picked {
          0% { transform: scale(0.85); opacity: 0.9; }
          50% { transform: scale(1.6); opacity: 0.2; }
          100% { transform: scale(0.85); opacity: 0.9; }
        }
      </style>
      <div style="position: relative; width: ${size}px; height: ${size}px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
        <div style="position: absolute; width: ${size}px; height: ${size}px; background-color: rgba(16, 185, 129, 0.45); border-radius: 50%; animation: gym-map-pulse-picked 1.5s infinite ease-in-out;"></div>
        <div style="position: relative; width: ${size - 12}px; height: ${size - 12}px; background: linear-gradient(135deg, ${pinColor}, #047857); border: 3px solid #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 24px rgba(16,185,129,0.6); z-index: 10;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

// ── Controller for FlyTo and Auto-Bounds ─────────────────────────────────────

function MapCameraController({ validBranches, selectedBranch, resetTrigger, pickedCoords }) {
  const map = useMap();

  useEffect(() => {
    if (pickedCoords && pickedCoords.lat && pickedCoords.lng) {
      map.flyTo([pickedCoords.lat, pickedCoords.lng], 17, {
        duration: 1.2,
      });
    } else if (selectedBranch && selectedBranch.lat && selectedBranch.lng) {
      map.flyTo([selectedBranch.lat, selectedBranch.lng], 17, {
        duration: 1.4,
        easeLinearity: 0.25,
      });
    } else if (validBranches.length > 0) {
      if (validBranches.length === 1) {
        map.flyTo([validBranches[0].lat, validBranches[0].lng], 16.5, {
          duration: 1.2,
        });
      } else {
        const bounds = L.latLngBounds(validBranches.map((b) => [b.lat, b.lng]));
        map.fitBounds(bounds, {
          padding: [40, 40],
          maxZoom: 16.5,
          animate: true,
          duration: 1.2,
        });
      }
    }
  }, [selectedBranch, validBranches, resetTrigger, pickedCoords, map]);

  return null;
}

// ── Controller for Map Interactions (Zoom / Drag enabled only when picking) ──

function MapInteractionsController({ isPickingLocation }) {
  const map = useMap();

  useEffect(() => {
    if (isPickingLocation) {
      map.dragging?.enable();
      map.touchZoom?.enable();
      map.doubleClickZoom?.enable();
      map.scrollWheelZoom?.enable();
      map.boxZoom?.enable();
      map.keyboard?.enable();
      if (map.zoomControl) {
        const container = map.zoomControl.getContainer();
        if (container) container.style.display = "block";
      }
    } else {
      map.dragging?.disable();
      map.touchZoom?.disable();
      map.doubleClickZoom?.disable();
      map.scrollWheelZoom?.disable();
      map.boxZoom?.disable();
      map.keyboard?.disable();
      if (map.zoomControl) {
        const container = map.zoomControl.getContainer();
        if (container) container.style.display = "none";
      }
    }
  }, [isPickingLocation, map]);

  return null;
}

// ── Controller for Map Clicks ────────────────────────────────────────────────

function MapEventsHandler({ isPickingLocation, onPickLocation }) {
  useMapEvents({
    click(e) {
      if (isPickingLocation && onPickLocation) {
        const lat = parseFloat(e.latlng.lat.toFixed(6));
        const lng = parseFloat(e.latlng.lng.toFixed(6));
        onPickLocation(lat, lng);
      }
    },
  });
  return null;
}

// ── Main Leaflet Container Component ─────────────────────────────────────────

export default function GymBranchesMapContainer({
  branches = [],
  selectedBranchId,
  onSelectBranch,
  isDarkMode = true,
  tileStyle = "auto", // 'auto' | 'dark' | 'light' | 'satellite'
  resetTrigger = 0,
  isPickingLocation = false,
  pickedCoords = null,
  onPickLocation = null,
}) {
  // Parse valid coordinates
  const validBranches = useMemo(() => {
    return branches
      .map((b) => ({
        ...b,
        lat: parseFloat(b.lat),
        lng: parseFloat(b.lng),
      }))
      .filter((b) => !isNaN(b.lat) && !isNaN(b.lng));
  }, [branches]);

  const selectedBranch = useMemo(() => {
    return validBranches.find((b) => b.id === selectedBranchId) || null;
  }, [validBranches, selectedBranchId]);

  // Determine Tile Layer URL
  const tileUrl = useMemo(() => {
    if (tileStyle === "satellite") {
      return "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
    }
    if (tileStyle === "dark" || (tileStyle === "auto" && isDarkMode)) {
      return "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
    }
    return "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
  }, [tileStyle, isDarkMode]);

  // Default Center (Baghdad fallback or first branch)
  const defaultCenter = useMemo(() => {
    if (pickedCoords) return [pickedCoords.lat, pickedCoords.lng];
    if (selectedBranch) return [selectedBranch.lat, selectedBranch.lng];
    if (validBranches.length > 0)
      return [validBranches[0].lat, validBranches[0].lng];
    return [33.3152, 44.3661];
  }, [pickedCoords, selectedBranch, validBranches]);

  return (
    <div className={`w-full h-full relative overflow-hidden z-0 isolate ${isPickingLocation ? "cursor-crosshair" : ""}`}>
      <style>{`
        .custom-gym-map-popup .leaflet-popup-content-wrapper {
          background: var(--bg-card, #1e1b2e) !important;
          color: var(--text-primary, #ffffff) !important;
          border: 1px solid var(--border-color, rgba(255, 255, 255, 0.12)) !important;
          border-radius: 18px !important;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35) !important;
          padding: 4px !important;
          backdrop-filter: blur(12px) !important;
        }
        .custom-gym-map-popup .leaflet-popup-tip-container {
          overflow: visible !important;
        }
        .custom-gym-map-popup .leaflet-popup-tip {
          background: var(--bg-card, #1e1b2e) !important;
          border: 1px solid var(--border-color, rgba(255, 255, 255, 0.12)) !important;
          box-shadow: none !important;
        }
        .custom-gym-map-popup .leaflet-popup-close-button {
          color: var(--text-secondary, #94a3b8) !important;
          top: 10px !important;
          left: 10px !important;
          right: auto !important;
          font-size: 16px !important;
        }
        .custom-gym-map-popup .leaflet-popup-close-button:hover {
          color: var(--text-primary, #ffffff) !important;
        }
      `}</style>
      <MapContainer
        center={defaultCenter}
        zoom={14}
        dragging={isPickingLocation}
        scrollWheelZoom={isPickingLocation}
        doubleClickZoom={isPickingLocation}
        touchZoom={isPickingLocation}
        boxZoom={isPickingLocation}
        keyboard={isPickingLocation}
        zoomControl={isPickingLocation}
        attributionControl={false}
        className="w-full h-full z-0 select-none"
        style={{ width: "100%", height: "100%", zIndex: 0 }}
      >
        <TileLayer attribution="&copy; CARTO / Esri" url={tileUrl} />

        <MapInteractionsController isPickingLocation={isPickingLocation} />

        <MapEventsHandler
          isPickingLocation={isPickingLocation}
          onPickLocation={onPickLocation}
        />

        {validBranches.map((branch) => {
          const isSelected = branch.id === selectedBranchId;
          const icon = createCustomPinIcon(isSelected, branch.name);

          return (
            <Marker
              key={branch.id}
              position={[branch.lat, branch.lng]}
              icon={icon}
              eventHandlers={{
                click: () => {
                  if (onSelectBranch) onSelectBranch(branch.id);
                },
              }}
            >
              <Popup className="custom-gym-map-popup">
                <div
                  dir="rtl"
                  className="p-1.5 min-w-[210px] text-right font-sans select-none"
                >
                  {/* Header */}
                  <div className="flex items-center gap-2.5 mb-2.5 pb-2.5 border-b border-[var(--border-color)]">
                    <div
                      style={{
                        background: "var(--avatar-bg)",
                        color: "var(--avatar-text)",
                        border: "1px solid var(--avatar-border)",
                      }}
                      className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 shadow-sm"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="1.8em"
                        height="1.8em"
                        viewBox="0 0 48 48"
                      >
                        <path d="M0 0h48v48H0z" fill="none" />
                        <defs>
                          <mask id="SVGXzdaRc6H">
                            <g
                              fill="none"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="4"
                            >
                              <path
                                fill="#fff"
                                fillRule="evenodd"
                                stroke="#fff"
                                d="m17 14l27 10v20H17z"
                                clipRule="evenodd"
                              />
                              <path stroke="#fff" d="M17 14L4 24v20h13" />
                              <path stroke="#000" d="M35 44V32l-9-3v15" />
                              <path stroke="#fff" d="M44 44H17" />
                            </g>
                          </mask>
                        </defs>
                        <path
                          fill="currentColor"
                          d="M0 0h48v48H0z"
                          mask="url(#SVGXzdaRc6H)"
                        />
                      </svg>
                    </div>
                    <span
                      style={{ color: "var(--text-primary)" }}
                      className="font-extrabold text-sm leading-tight"
                    >
                      {branch.name}
                    </span>
                  </div>

                  {/* Address */}
                  <p
                    style={{ color: "var(--text-secondary)" }}
                    className="text-xs font-medium mb-2 flex items-center gap-1.5"
                  >
                    <span className="text-red-500 font-bold shrink-0">
                      📍
                    </span>
                    <span>{branch.address}</span>
                  </p>

                  {/* Work hours */}
                  {branch.workTime && (
                    <div
                      style={{
                        color: "#070900",
                        backgroundColor: "#00e5ff",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
                      }}
                      className="text-[11px] font-extrabold mb-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg"
                    >
                      <span>{branch.workTime}</span>
                    </div>
                  )}

                  {/* Google Maps link */}
                  {branch.link && (
                    <a
                      href={branch.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: "var(--accent-violet)",
                        color: "var(--accent-text-solid)",
                      }}
                      className="w-full flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-extrabold rounded-xl transition-opacity hover:opacity-90 no-underline shadow-sm"
                    >
                      <span>توجيه إلى المكان (Google Maps)</span>
                      <span>↗</span>
                    </a>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Render Temporary Picked Location Marker */}
        {pickedCoords && (
          <Marker
            position={[pickedCoords.lat, pickedCoords.lng]}
            icon={createCustomPickedPinIcon()}
          >
            <Popup className="custom-gym-map-popup" autoOpen>
              <div dir="rtl" className="p-2 text-right font-sans text-xs">
                <span className="font-bold text-emerald-400 block mb-1">
                  📍 الموقع المحدد للفرع الجديد:
                </span>
                <span className="text-white font-mono block">
                  Lat: {pickedCoords.lat}, Lng: {pickedCoords.lng}
                </span>
              </div>
            </Popup>
          </Marker>
        )}

        <MapCameraController
          validBranches={validBranches}
          selectedBranch={selectedBranch}
          resetTrigger={resetTrigger}
          pickedCoords={pickedCoords}
        />
      </MapContainer>
    </div>
  );
}

