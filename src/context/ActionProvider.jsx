import { useCallback, useMemo, useRef } from "react";
import { ActionContext } from "./ActionContext";

export const ActionProvider = ({ children }) => {
  const actions = useRef({});

  const registerAction = useCallback((name, handler) => {
    actions.current[name] = handler;

    return () => {
      if (actions.current[name] === handler) {
        delete actions.current[name];
      }
    };
  }, []);

  const executeAction = useCallback(async (name, args) => {
    const action = actions.current[name];

    if (!action) {
      throw new Error(`Action ${name} is not available`);
    }

    return await action(args);
  }, []);

  const value = useMemo(
    () => ({ registerAction, executeAction }),
    [registerAction, executeAction],
  );

  return (
    <ActionContext.Provider value={value}>{children}</ActionContext.Provider>
  );
};
