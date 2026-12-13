import React from "react";
import { GoogleMap, useLoadScript } from "@react-google-maps/api";
import env from "react-dotenv";

const mapContainerStyle = {
  width: "100%",
  height: "360px",
  borderRadius: "14px"
};

const options = {
  zoomControl: true
};

function Map({ center }) {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: env.MAP_API
  });

  if (loadError) return <p className="muted">The map could not load.</p>;
  if (!isLoaded) return <p className="muted">Loading map...</p>;
  if (!center) return <p className="muted">Search for a city or use your location to see it on the map.</p>;

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      zoom={12}
      center={center}
      options={options}
    />
  );
}

export default Map;
