import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate, useResolvedPath, type LinkProps } from "react-router-dom";
import { X } from "lucide-react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { LoginPage } from "../../../pages/auth/LoginPage/LoginPage";
import { RegisterPage } from "../../../pages/auth/RegisterPage/RegisterPage";
import { ForgotPasswordPage } from "../../../pages/auth/ForgotPasswordPage/ForgotPasswordPage";
import "./ContentAccess.css";

const AccessContext = createContext<(destination: string) => void>(() => undefined);

export function ContentAccess({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [request, setRequest] = useState<{ destination: string; key: string }>();
  const [mode, setMode] = useState<"login" | "register" | "reset">("login");
  const dialog = useRef<HTMLDialogElement>(null);
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);
  const destination = request?.key === location.key ? request.destination
    : dismissedKey === location.key ? undefined : location.state?.contentAccess as string | undefined;

  useEffect(() => {
    const element = dialog.current;
    if (destination && !user && element && !element.open) element.showModal();
    if ((!destination || user) && element?.open) element.close();
  }, [destination, user]);

  function dismiss() {
    setDismissedKey(location.key);
    setRequest(undefined);
    setMode("login");
    if (location.state?.contentAccess) {
      navigate(location.pathname + location.search + location.hash, { replace: true });
    }
  }

  function continueToContent() {
    setRequest(undefined);
    setMode("login");
    if (destination) navigate(destination, { replace: Boolean(location.state?.contentAccess) });
  }

  return <AccessContext.Provider value={target => {
    setDismissedKey(null);
    setMode("login");
    setRequest({ destination: target, key: location.key });
  }}>
    {children}
    <dialog ref={dialog} className="content-access-dialog" aria-label={mode === "register" ? "Opprett konto" : mode === "reset" ? "Glemt passord" : "Logg inn"}
      onCancel={event => { event.preventDefault(); dismiss(); }} onClick={event => { if (event.target === dialog.current) dismiss(); }}>
      {destination && <>
        <button type="button" className="folder-modal-close-button content-access-close" aria-label="Lukk" onClick={dismiss}><X size={21} /></button>
        {mode === "register" ? <RegisterPage destination={destination} onLogin={() => setMode("login")} onSuccess={continueToContent} />
          : mode === "reset" ? <ForgotPasswordPage onLogin={() => setMode("login")} />
          : <LoginPage onSuccess={continueToContent} onRegister={() => setMode("register")} onReset={() => setMode("reset")} />}
      </>}
    </dialog>
  </AccessContext.Provider>;
}

export function ContentLink({ to, onClick, ...props }: LinkProps) {
  const { user } = useContext(AuthContext);
  const open = useContext(AccessContext);
  const target = useResolvedPath(to);
  return <Link {...props} to={to} onClick={event => {
    if (!user && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && (!props.target || props.target === "_self")) {
      event.preventDefault();
      open(target.pathname + target.search + target.hash);
      return;
    }
    onClick?.(event);
  }} />;
}
