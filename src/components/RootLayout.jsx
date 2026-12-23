import { Outlet, useLocation } from "react-router-dom";
import { AiChat } from "./landing/layout/header/aiAssistant/AiChat";
import { useEffect, useRef } from "react";

const RootLayout = () => {
  const location = useLocation();
  const navHistoryRef = useRef([]);

  useEffect(() => {
		const currentPath = location.pathname + location.search

		if (navHistoryRef.current.at(-1) !== currentPath) {
			navHistoryRef.current.push(currentPath)
		}
	}, [location.pathname, location.search]);

  return (
    <>
      {/* pages */}
      <Outlet />

      {/* ai chat */}
      <AiChat navHistoryRef={navHistoryRef} />
    </>
  );
};

export { RootLayout };
