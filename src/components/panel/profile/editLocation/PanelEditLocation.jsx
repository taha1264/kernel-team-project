import { useEffect, useState } from "react";
import { LocationPicker } from "../../../common/locationPicker/LocationPicker";
import { useSelector } from "react-redux";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editProfileInfo } from "../../../../services/api/put-data/editProfile";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const PanelEditLocation = () => {
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const [location, setLocation] = useState(null);

  const [coordinates] = useState([
    userInfo?.latitude || 35.6892,
    userInfo?.longitude || 51.389,
  ]);

  const queryClient = useQueryClient();

  const { mutate, isPending, isError, error, isSuccess } = useMutation({
    mutationFn: editProfileInfo,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profileInfo"],
      });
    },
  });

  useEffect(() => {
    if (isPending) toast(t("panelProfile.toast.loading"));
    else if (isSuccess) {
      toast.success(t("panelProfile.toast.success"));
      navigate("/panel/profile/profileLinks");
    } else if (isError) toast.error(t("panelProfile.toast.error") + error.message);
  }, [isPending, isError, error, isSuccess, navigate]);

  const handleConfirmLocation = () => {
    console.log(location);

    const formData = new FormData();

    formData.append("Latitude", location?.lat);
    formData.append("Longitude", location?.lng);
    formData.append("BirthDay", userInfo?.birthDay);
    formData.append("Gender", userInfo?.gender);

    mutate(formData);
  };

  return (
    <div className="w-full h-fit py-10" dir={i18n.dir()}>
      <p className="text-[15px] text-(--color-primary)">
        {t("panelProfile.text1")}
      </p>

      {/* location */}
      {userInfo && (
        <LocationPicker
          key="profile-location"
          setLocation={setLocation}
          coordinates={coordinates}
          userInfo={userInfo}
        />
      )}

      <button
        type="button"
        onClick={handleConfirmLocation}
        className="
                    px-3 py-2 w-fit 
                    bg-(--color-primary) hover:bg-(--color-primary2) 
                    text-white rounded-4xl 
                    cursor-pointer transition-colors
                "
      >
        {t("panelProfile.text2")}
      </button>
    </div>
  );
};

export { PanelEditLocation };