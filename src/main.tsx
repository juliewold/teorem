import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/card.css";
import App from "./App.tsx";
import "./styles/theme.css";
import { AuthProvider } from "./context/AuthContext/AuthProvider";
import { handleOAuthErrorRedirect } from "./services/auth/oauthErrorRedirect";
import { registerServiceWorker } from "./services/pwa/installedApp";

handleOAuthErrorRedirect();
registerServiceWorker();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
);