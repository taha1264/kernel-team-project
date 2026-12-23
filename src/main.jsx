import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/Styles/index.css'
import 'react-loading-skeleton/dist/skeleton.css'
import './i18n'
import App from './app/App.jsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { store } from "./hooks/redux/store.js";
import { LocalizedTourProvider } from "./components/common/tour/LocalizedTourProvider.jsx";
import { disableBodyScroll, enableBodyScroll } from "body-scroll-lock";
import { ActionProvider } from "./context/ActionProvider.jsx";

const tourStyles = {
  popover: (base) => ({
    ...base,
    backgroundColor: "#fff",
    borderRadius: "12px",
    color: "#333",
  }),
  maskArea: (base) => ({
    ...base,
    rx: 8,
  }),
  maskWrapper: (base) => ({
    ...base,
    color: "rgba(0,0,0,0.6)",
  }),
};

const queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ActionProvider>
          <Toaster />
          <LocalizedTourProvider
            steps={[]}
            scrollSmooth
            showBadge
            showCloseButton
            disableInteraction
            afterOpen={() => disableBodyScroll(document.body)}
            beforeClose={() => enableBodyScroll(document.body)}
            styles={tourStyles}
          >
            <App />
          </LocalizedTourProvider>
        </ActionProvider>
      </Provider>
    </QueryClientProvider>
  </StrictMode>,
);