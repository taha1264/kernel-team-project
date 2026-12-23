import { useRef } from "react";
import { EventsContent } from "./content/EventsContent";
import { EventsHeader } from "./header/EventsHeader";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Events = () => {
  const layoutRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(layoutRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
      });
    },
    { scope: layoutRef },
  );

  return (
    <div ref={layoutRef}>
      {/* header */}
      <EventsHeader />

      {/* content */}
      <EventsContent />
    </div>
  );
};

export { Events };
