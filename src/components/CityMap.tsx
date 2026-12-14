import { useEffect } from "react";
import { CircleMarker, MapContainer, TileLayer, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { bandColor, type Locality } from "../lib/localities";

function FlyTo({ target }: { target: Locality | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], 14, { duration: 0.8 });
  }, [target, map]);
  return null;
}

interface Props {
  all: Locality[];
  visible: Set<string>;
  selected: Locality | null;
  onSelect: (l: Locality) => void;
}

export default function CityMap({ all, visible, selected, onSelect }: Props) {
  return (
    <MapContainer center={[26.85, 80.96]} zoom={12} scrollWheelZoom className="map" aria-label="Map of Lucknow localities">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      {all.map((l) => {
        const on = visible.has(l.name);
        const isSel = selected?.name === l.name;
        return (
          <CircleMarker
            key={l.name}
            center={[l.lat, l.lng]}
            radius={isSel ? 16 : 8 + l.pricePerSqft / 1500}
            pathOptions={{
              color: isSel ? "#f28c28" : "#ffffff",
              weight: isSel ? 4 : 2,
              fillColor: bandColor(l.pricePerSqft),
              fillOpacity: on ? 0.9 : 0.15,
              opacity: on ? 1 : 0.3,
            }}
            eventHandlers={{ click: () => onSelect(l) }}
          >
            <Tooltip direction="top" offset={[0, -6]}>
              <b>{l.name}</b> · ₹{l.pricePerSqft.toLocaleString("en-IN")}/sq ft
            </Tooltip>
          </CircleMarker>
        );
      })}
      <FlyTo target={selected} />
    </MapContainer>
  );
}
