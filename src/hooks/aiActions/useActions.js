import { useContext } from "react";
import { ActionContext } from "../../context/ActionContext";

export const useActions = () => {
  const context = useContext(ActionContext);

  if (!context) {
    throw new Error("useActions must be used within ActionProvider");
  }

  return context;
};
