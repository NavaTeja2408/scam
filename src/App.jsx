import { useEffect, useRef, useState } from "react";
import { UAParser } from "ua-parser-js";
import emailjs from "@emailjs/browser"; // install with: npm install @emailjs/browser
import "./App.css";

function App() {
  const startTimeRef = useRef(Date.now());

  const [details, setDetails] = useState({});

  useEffect(() => {
    const parser = new UAParser();
    const uaResult = parser.getResult();

    const browser = uaResult.browser.name;
    const os = uaResult.os.name;

    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((location) => {
        const { country_name, region, latitude, longitude } = location;

        const data = {
          to_email: "teja29204@gmail.com",
          route: "home-page",
          browser,
          os,
          country: country_name,
          state: region,
          latitude,
          longitude,
          startTime: new Date(startTimeRef.current).toISOString(),
        };

        setDetails(data);

        console.log("Route Access Info:", data);

        // send via EmailJS
        emailjs
          .send(
            "service_ztewnqy", // EmailJS service ID
            "template_nr5pnp5", // EmailJS template ID
            data,
            "iAaWmS8NcqlFM2HZq" // EmailJS public key
          )
          .then(
            (result) => {
              console.log("Email sent:", result.text);
            },
            (error) => {
              console.error("Email error:", error);
            }
          );
      })
      .catch((err) => console.error("IP Location fetch error", err));
  }, []);

  return (
    <div>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg,#0f172a,#0b1220)",
          color: "#fff",
          fontFamily:
            "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
          padding: 20,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: 36, margin: 0 }}>Thank you</h1>
        </div>
      </div>
    </div>
  );
}

export default App;
