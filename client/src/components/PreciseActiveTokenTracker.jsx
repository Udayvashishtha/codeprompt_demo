import { useEffect, useRef } from "react";
import axios from "axios";

export default function PreciseActiveTokenTracker() {
  const lastActiveTime = useRef(null); // timestamp when user was active
  const totalActiveTime = useRef(0);   // total active time in seconds
  const timer = useRef(null);

  const sendActiveTime = async (seconds) => {
    if (seconds <= 0) return;
    
    console.log(`Sending active time: ${seconds} seconds to server`);
    try {
      await axios.post(
        "http://localhost:9000/ai/auth/extend-active",
        { seconds },
        { withCredentials: true }
      );
  
    } catch (err) {
      console.log("Failed to extend token");
    }
  };

  const startTracking = () => {
    if (!lastActiveTime.current) lastActiveTime.current = Date.now();

    timer.current = setInterval(() => {
      const now = Date.now();
      totalActiveTime.current += Math.floor((now - lastActiveTime.current) / 1000);
      lastActiveTime.current = now;


     
    }, 1000);
  };

  const stopTracking = () => {
   

    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;

      // calculate active time until now
      const now = Date.now();
      const activeSeconds = Math.floor((now - lastActiveTime.current) / 1000);
      sendActiveTime(totalActiveTime.current + activeSeconds);

      totalActiveTime.current = 0;
      lastActiveTime.current = null;
    }
  };

  useEffect(() => {
    startTracking();
    

    const handleVisibility = () => {
      if (document.hidden) {
        stopTracking(); // stop and send precise active time
    
         console.log("Active seconds counted:", totalActiveTime.current);
      } else {
        startTracking(); // resume tracking
        console.log("Resumed tracking");
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("beforeunload", stopTracking);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("beforeunload", stopTracking);
      stopTracking();
    };
  }, []);

  return<>null</>;
}
