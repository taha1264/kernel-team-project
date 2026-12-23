import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import currentLocationIconLight from "../../../assets/icons/panel/current-location-svgrepo-comLight.svg";
// import currentLocationIconDark from "../../../assets/icons/panel/current-location-svgrepo-comDark.svg"

const HandleMapClick = ({ onSelected }) => {
  useMapEvents({
    click(e) {
      onSelected({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      });
    },
  });

  return null;
};

const MapController = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(position);
  }, [position, map]);

  return null;
};

const LocationPicker = ({
  setLocation = undefined,
  isAbsolute = false,
  coordinates,
  userInfo = undefined,
}) => {
  const { t } = useTranslation();

  const [position, setPosition] = useState(coordinates);

  const [selected, setSelected] = useState(null);

  const handleOnMapSelect = ({ lat, lng }) => {
    const location = { lat, lng };

    setPosition([lat, lng]);
    setSelected([lat, lng]);

    if (setLocation) setLocation(location);
  };

  const getUserCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        handleOnMapSelect({
          lat: coords.latitude,
          lng: coords.longitude,
        });
      },
      () => {
        console.log(t("locationPicker.error"));
        toast.error(t("locationPicker.error"));
      },
    );
  };

  return (
    <div className="my-5 relative">
      {!isAbsolute && (
        <button
          type="button"
          onClick={getUserCurrentLocation}
          className="
                    bg-white dark:bg-[#3773ff]
                    px-3 py-2 rounded-4xl 
                    shadow-sm hover:shadow-lg transition-shadow 
                    mb-5 cursor-pointer text-center
                    flex items-center gap-1.5
                    absolute bottom-2 right-2 z-10
                "
        >
          <img src={currentLocationIconLight} className="h-8" />
          {t("locationPicker.currentLocation")}
        </button>
      )}

      {/* <MapContainer
                center={position}
                zoom={13}
                className="h-96 w-full z-5"
                dragging={isAbsolute ? false : true}
                scrollWheelZoom={isAbsolute ? false : true}
                doubleClickZoom={isAbsolute ? false : true}
                keyboard={isAbsolute ? false : true}
            > */}
      <MapContainer
        key="location-picker-map"
        center={position}
        zoom={13}
        className="h-96 w-full z-5"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {!isAbsolute && <HandleMapClick onSelected={handleOnMapSelect} />}

        {!isAbsolute && <MapController position={position} />}

        {selected && <Marker position={selected} />}

        {isAbsolute && <Marker position={position} />}

        {userInfo?.latitude && <Marker position={position} />}
      </MapContainer>
    </div>
  );
};

export { LocationPicker };