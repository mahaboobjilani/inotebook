import { useEffect, useState } from "react";
import "../styles/Alert.css";

// simple event bus
let alertHandler;

export function showAlert(message) {
  if (alertHandler) {
    alertHandler(message);
  }
}
function Alert() {
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    // register handler
    alertHandler = (message) => {
      setAlertMessage(message);

      // auto clear after 3s
      setTimeout(() => {
        setAlertMessage("");
      }, 3000);
    };

    return () => {
      alertHandler = null;
    };
  }, []);

  if (!alertMessage) return null;

  return <div className="global-alert">{alertMessage}</div>;
}

export default Alert;
