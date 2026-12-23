import { TourProvider } from "@reactour/tour";
import { useTranslation } from "react-i18next";

const LocalizedTourProvider = ({ children, ...props }) => {
  const { i18n } = useTranslation();

  return (
    <TourProvider {...props} rtl={i18n.dir() === "rtl"}>
      {children}
    </TourProvider>
  );
};

export { LocalizedTourProvider };