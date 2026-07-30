import { useEffect, useState } from "react";
import { CircleMarker, Popup, useMap } from "react-leaflet";

function UserLocation() {
  const [position, setPosition] = useState(null);
  const map = useMap();

  useEffect(() => {
    map.locate().on("locationfound", function (e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
    });
  }, [map]);

  return position === null ? null : (
    <CircleMarker center={position} radius={10} pathOptions={{ color: "blue", fillColor: "blue", fillOpacity: 0.5 }}>
      <Popup>
        <strong>Your Location</strong><br/>
        Live GPS<br/>
        Future use: Nearest truck, recycling centre, smart bin
      </Popup>
    </CircleMarker>
  );
}

export default UserLocation;
