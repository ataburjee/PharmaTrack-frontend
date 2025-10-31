import { useState, useEffect } from "react";
import { FiMapPin } from "react-icons/fi";

export default function LiveLocation() {
  const [location, setLocation] = useState("Detecting location...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const fetchLocation = async (latitude, longitude) => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        );
        const data = await response.json();

        const city =
          data.address.city ||
          data.address.town ||
          data.address.village ||
          data.address.suburb ||
          "Unknown city";
        const country = data.address.country || "Unknown country";

        setLocation(`${city}, ${country}`);
      } catch (error) {
        console.error("Reverse geocoding failed:", error);
        setLocation("Unable to determine location");
      } finally {
        setLoading(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchLocation(latitude, longitude);
        },
        (error) => {
          console.warn("Geolocation error:", error);
          setLocation("Location access denied");
          setLoading(false);
        }
      );
    } else {
      setLocation("Geolocation not supported");
      setLoading(false);
    }
  }, []);

  return (
    <div className="flex items-center gap-2 text-blue-600 font-medium">
      <FiMapPin className="text-blue-600 text-lg" />
      <span>{loading ? "Detecting location..." : location}</span>
    </div>
  );
}
