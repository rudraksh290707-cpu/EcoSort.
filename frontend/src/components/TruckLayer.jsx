import { Marker, Popup } from "react-leaflet";
import L from "leaflet";

const truckIcon = new L.DivIcon({
  className: "custom-div-icon",
  html: `<div style="background-color:#4a5568; width:24px; height:24px; border-radius:4px; border:2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center; color:white; font-size:12px;">T</div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

function TruckLayer({ position, destination, collected, totalStops, active }) {
  if (!active) return null;

  return (
    <Marker position={position} icon={truckIcon}>
      <Popup>
        <strong>Truck Status</strong><br/>
        Destination: {destination ? destination.name : "None"}<br/>
        Collected Bins: {collected} / {totalStops}<br/>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
           <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${totalStops > 0 ? (collected/totalStops)*100 : 0}%` }}></div>
        </div>
        AI Route Status: Active
      </Popup>
    </Marker>
  );
}

export default TruckLayer;
