import { Polyline, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const stopIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function RouteLayer({ routeBins, truckPosition }) {
  if (!routeBins || routeBins.length === 0) return null;

  const positions = [truckPosition, ...routeBins.map(b => [b.lat, b.lng])];

  return (
    <>
      <Polyline positions={positions} color="blue" weight={4} opacity={0.7} />
      {routeBins.map((bin, idx) => (
        <Marker key={bin.id} position={[bin.lat, bin.lng]} icon={stopIcon}>
          <Popup>
            <strong>Bin Details</strong><br/>
            {bin.name}<br/>
            Fill %: {bin.fill}%<br/>
            Stop Number: {idx + 1}
          </Popup>
        </Marker>
      ))}
    </>
  );
}

export default RouteLayer;
