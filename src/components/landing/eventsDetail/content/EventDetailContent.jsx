import { useTranslation } from "react-i18next";
import DescriptionBlocks from "../../../common/descriptionBlocks/DescriptionBlocks";
import { LocationPicker } from "../../../common/locationPicker/LocationPicker";
import { useState } from "react";

export const EventDetailContent = ({ eventData }) => {
  const { i18n } = useTranslation();

  const [coordinates] = useState([eventData?.latLocation, eventData?.lngLocation]);

  return (
    <div
      dir={i18n.dir()}
      className="flex flex-col gap-6 text-sm leading-7  w-167"
    >
      <DescriptionBlocks value={eventData?.description} />

      {/* map */}
      <div className="p-10 mx-auto xl:w-380 w-full">
        <LocationPicker isAbsolute={true} coordinates={coordinates} />
      </div>
    </div>
  );
};
export default EventDetailContent;
