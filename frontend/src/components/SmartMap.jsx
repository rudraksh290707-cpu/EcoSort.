import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import UserLocation from "./UserLocation";
import TruckLayer from "./TruckLayer";
import RouteLayer from "./RouteLayer";
import L from "leaflet";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const getBinIcon = (fill) => {
  let color = fill >= 90 ? "red" : fill >= 70 ? "orange" : "green";
  return new L.DivIcon({
    className: "custom-div-icon",
    html: `<div style="background-color:${color}; width:20px; height:20px; border-radius:50%; border:2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

const recycleIcon = new L.DivIcon({
    className: "custom-div-icon",
    html: `<div style="background-color:blue; width:20px; height:20px; border-radius:50%; border:2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center; color:white; font-size:12px;">R</div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

function SmartMap() {
  const { bins, routeGenerated, routeBins, truckPosition, currentDestination, collectedBins, collectionStarted } = useContext(AppContext);

  const recyclingCentres = [
    { id: 1, name: "Central Recycling", lat: 28.6120, lng: 77.2050, accepted: "Plastic, Paper" }
  ];

  return (
    <div className="h-[550px] w-full rounded-3xl overflow-hidden shadow-xl z-0 relative">
      <MapContainer center={[28.6139, 77.2090]} zoom={15} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <UserLocation />
        
        {bins.map(bin => (
          <Marker key={bin.id} position={[bin.lat, bin.lng]} icon={getBinIcon(bin.fill)}>
            <Popup>
              <strong>{bin.name}</strong><br/>
              {bin.location}<br/>
              Waste Type: {bin.type}<br/>
              Fill Level: {bin.fill}%<br/>
              Status: {bin.fill >= 90 ? "Overflow" : bin.fill >= 70 ? "Warning" : "Healthy"}<br/>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                 <div className={`h-2 rounded-full ${bin.fill >= 90 ? 'bg-red-500' : bin.fill >= 70 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${bin.fill}%` }}></div>
              </div>
            </Popup>
          </Marker>
        ))}

        {recyclingCentres.map(center => (
          <Marker key={`rc-${center.id}`} position={[center.lat, center.lng]} icon={recycleIcon}>
            <Popup>
              <strong>{center.name}</strong><br/>
              Municipal Recycling Centre<br/>
              Accepted Waste: {center.accepted}
            </Popup>
          </Marker>
        ))}

        {routeGenerated && (
          <RouteLayer routeBins={routeBins} truckPosition={truckPosition} />
        )}

        <TruckLayer 
          position={truckPosition} 
          destination={currentDestination}
          collected={collectedBins}
          totalStops={routeBins.length}
          active={routeGenerated}
        />
      </MapContainer>
    </div>
  );
}

export default SmartMap;
