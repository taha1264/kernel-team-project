import { useDispatch } from "react-redux";
import { clearCurrentContent, setCurrentContent } from "../../../hooks/redux/CurrentContentSlice";
import { PanelChangePass } from "./changePass/PanelChangePass";
import { PanelActiveVerification } from "./verification/PanelActiveVerification";
import { useEffect } from "react";

const PanelSecurity = () => {
  const dispatch = useDispatch();

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutSecurityPage:
          "The Security Settings page allows users to manage their account security. Users can: Change their current password by providing their existing password and a new password. Enable two-factor authentication (2FA) to add an extra layer of security to their account. Use the available information to answer questions about the security settings page. Do not claim that any security setting has been changed unless the user has explicitly completed the corresponding action."
      }),
    );

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [dispatch]);

  return (
    <div className="panel-security-page w-full h-fit p-10 bg-white dark:bg-gray-800 rounded-2xl my-5 shadow-lg overflow-hidden flex flex-col gap-10">
      {/* change pass */}
      <PanelChangePass />

      {/* two step verification */}
      <PanelActiveVerification />
    </div>
  );
};

export { PanelSecurity };
