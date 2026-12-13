import React, { useState, useEffect } from "react";
import { GoogleMap, useLoadScript } from "@react-google-maps/api";
import env from "react-dotenv";

const mapContainerStyle = {
  width: "100%",
  height: "360px",
  borderRadius: "14px"
};

const center = {
  lat: 0,
  lng: 0
};

const options = {
  zoomControl: true
};

function Map() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: env.MAP_API
  });
  const [currentLocation, setCurrentLocation] = useState(center);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords;
          setCurrentLocation({ lat: latitude, lng: longitude });
        },
        () => {
          console.log("Error getting location");
        }
      );
    }
  }, []);

  if (loadError) return <p className="muted">The map could not load.</p>;
  if (!isLoaded) return <p className="muted">Loading map...</p>;

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      zoom={15}
      center={currentLocation}
      options={options}
    />
  );
}

export default Map;
