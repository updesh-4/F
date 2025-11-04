"use client";

import { MapContainer, TileLayer, Marker, Circle, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png?url";
import markerIcon from "leaflet/dist/images/marker-icon.png?url";
import markerShadow from "leaflet/dist/images/marker-shadow.png?url";

interface InteractiveMapProps {
  lat: number;
  lng: number;
  riskColor: string;
  riskLevel?: "Low" | "Medium" | "High" | "Very High";
}

// Fix default marker icon in React/Next.js
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// MapUpdater: recenters the map when lat/lng change
function MapUpdater({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], 15);
  }, [lat, lng, map]);
  return null;
}

// Function to determine radius based on risk level
function getRadius(riskLevel?: "Low" | "Medium" | "High" | "Very High") {
  switch (riskLevel) {
    case "Very High":
      return 2000;
    case "High":
      return 1500;
    case "Medium":
      return 1000;
    case "Low":
      return 500;
    default:
      return 1000;
  }
}

// Optional: custom marker icon with colored circle
function getCustomMarker(riskColor: string) {
  return new L.Icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
    className: "custom-marker",
  });
}

export default function InteractiveMap({
  lat,
  lng,
  riskColor,
  riskLevel,
}: InteractiveMapProps) {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={10}
      scrollWheelZoom={false}
      style={{ width: "100%", height: "400px", borderRadius: "8px" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {/* Marker at selected location */}
      <Marker position={[lat, lng]} icon={getCustomMarker(riskColor)} />

      {/* Circle representing flood risk */}
      <Circle
        center={[lat, lng]}
        radius={getRadius(riskLevel)}
        pathOptions={{
          color: riskColor,
          fillColor: riskColor,
          fillOpacity: 0.5,
        }}
      />

      {/* Update map view on coordinates change */}
      <MapUpdater lat={lat} lng={lng} />
    </MapContainer>
  );
}
