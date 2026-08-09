"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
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

// ── Controller for FlyTo and Auto-Bounds ─────────────────────────────────────

function MapCameraController({ validBranches, selectedBranch, resetTrigger }) {
  const map = useMap();

  // Handle flying to selected branch or fitting all bounds
  useEffect(() => {
    if (selectedBranch && selectedBranch.lat && selectedBranch.lng) {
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
  }, [selectedBranch, validBranches, resetTrigger, map]);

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
    if (selectedBranch) return [selectedBranch.lat, selectedBranch.lng];
    if (validBranches.length > 0)
      return [validBranches[0].lat, validBranches[0].lng];
    return [33.3152, 44.3661];
  }, [selectedBranch, validBranches]);

  if (validBranches.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-color)]">
        <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mb-3">
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <p className="text-sm font-bold text-[var(--text-primary)]">
          لم يتم العثور على إحداثيات صحيحة للأفرع
        </p>
        <p className="text-xs text-[var(--text-secondary)] mt-1">
          يرجى إضافة إحداثيات الخطوط والأطوال للفرع لتظهر على الخريطة
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative overflow-hidden z-0 isolate">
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
        zoom={15}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        touchZoom={false}
        boxZoom={false}
        keyboard={false}
        zoomControl={false}
        attributionControl={false}
        className="w-full h-full z-0 select-none"
        style={{ width: "100%", height: "100%", zIndex: 0 }}
      >
        <TileLayer attribution="&copy; CARTO / Esri" url={tileUrl} />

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
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="1.5em"
                        height="1.5em"
                        viewBox="0 0 24 24"
                      >
                        <path d="M0 0h24v24H0z" fill="none" />
                        <path
                          fill="currentColor"
                          d="m15.99 4.95l.53-.53zM8.737 19.43l-.53.53zm-4.116-4.12l.53-.53zm12.945-.315l-.264-.702zm-1.917.72l.264.703zM8.332 8.383l-.704-.258zm.695-1.896l.704.258zm-3.182 4.188l.2.723zm1.457-.539l-.438-.609zm.374-.345l.57.487zm6.575 6.59l.491.568zm-.87 1.821l-.723-.199zm.536-1.454l-.61-.438zM2.719 12.755l-.75.005zm.212-.803l-.65-.374zm8.374 9.391l.001-.75zm.788-.208l-.371-.652zm9.872-8.83l.733.158zM11.697 2.036l.162.732zm10.658 8.594a.75.75 0 1 0-1.305.74zm-4.349-2.6a.75.75 0 0 0 1.061-1.06zM9.269 18.9l-4.117-4.12l-1.06 1.06l4.116 4.12zm8.034-4.607l-1.917.72l.528 1.405l1.917-.72zM9.036 8.64l.695-1.896l-1.408-.516l-.695 1.896zm-2.992 2.756c.712-.196 1.253-.334 1.696-.652l-.876-1.218c-.173.125-.398.198-1.218.424zm1.584-3.272c-.293.8-.385 1.018-.523 1.18l1.142.973c.353-.415.535-.944.79-1.637zm.112 2.62q.281-.203.507-.467l-1.142-.973a1.4 1.4 0 0 1-.241.222zm7.646 4.268c-.689.26-1.214.445-1.626.801l.982 1.135c.16-.14.377-.233 1.172-.531zM14.104 18.4c.225-.819.298-1.043.422-1.216l-1.218-.875c-.318.443-.455.983-.65 1.693zm-.344-2.586q-.256.22-.452.495l1.218.875q.095-.132.216-.236zm-8.608-1.036c-.646-.647-1.084-1.087-1.368-1.444c-.286-.359-.315-.514-.315-.583l-1.5.009c.003.582.292 1.07.641 1.508c.35.44.861.95 1.481 1.57zm.494-4.828c-.845.234-1.542.424-2.063.634c-.52.208-1.012.49-1.302.994l1.3.748c.034-.06.136-.18.56-.35s1.022-.337 1.903-.58zm-2.177 2.8a.84.84 0 0 1 .111-.424l-1.3-.748a2.34 2.34 0 0 0-.311 1.182zm4.739 7.21c.624.624 1.137 1.139 1.579 1.49c.44.352.931.642 1.517.643l.002-1.5c-.069 0-.224-.029-.585-.316c-.36-.286-.802-.727-1.452-1.378zm4.45-1.958c-.245.888-.412 1.49-.583 1.917c-.172.428-.293.53-.353.564l.743 1.303c.51-.29.792-.786 1.002-1.309c.21-.524.402-1.225.637-2.077zm-1.354 4.091c.407 0 .807-.105 1.161-.307l-.743-1.303a.84.84 0 0 1-.416.11zm6.527-6.397c1.361-.511 2.463-.923 3.246-1.358c.795-.44 1.431-.996 1.621-1.875l-1.466-.317c-.054.25-.232.52-.883.88c-.663.369-1.638.737-3.046 1.266zM16.52 4.42c-1.036-1.037-1.872-1.876-2.595-2.414c-.734-.544-1.508-.897-2.39-.702l.324 1.464c.25-.055.569-.005 1.172.443c.612.455 1.357 1.197 2.428 2.27zM9.731 6.744c.522-1.423.885-2.41 1.25-3.08c.36-.66.628-.84.878-.896l-.323-1.464c-.882.194-1.435.84-1.872 1.642c-.431.792-.837 1.906-1.341 3.282zm11.32 4.626c.2.355.224.58.181.776l1.466.317c.142-.657-.018-1.26-.343-1.833zm-5.592-5.89l2.547 2.55l1.061-1.06l-2.547-2.55z"
                        />
                        <path
                          fill="currentColor"
                          d="M1.47 21.47a.75.75 0 0 0 1.06 1.06zm5.714-3.598a.75.75 0 0 0-1.061-1.06zM2.53 22.53l4.653-4.658l-1.061-1.06l-4.654 4.658z"
                        />
                      </svg>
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
                      <span className="shrink-0 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="1.3em"
                          height="1.3em"
                          viewBox="0 0 32 32"
                        >
                          <path d="M0 0h32v32H0z" fill="none" />
                          <path
                            fill="currentColor"
                            d="M16 30a14 14 0 1 1 14-14a14 14 0 0 1-14 14m0-26a12 12 0 1 0 12 12A12 12 0 0 0 16 4"
                          />
                          <path
                            fill="currentColor"
                            d="M20.59 22L15 16.41V7h2v8.58l5 5.01z"
                          />
                        </svg>
                      </span>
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

        <MapCameraController
          validBranches={validBranches}
          selectedBranch={selectedBranch}
          resetTrigger={resetTrigger}
        />
      </MapContainer>
    </div>
  );
}
