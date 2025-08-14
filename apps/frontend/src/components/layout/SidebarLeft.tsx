import React from "react";
import icon_left_sidebar from "@/assets/icon-left-sidebar.png";

const ICON_SIZE = 36;
const ICON_POSITIONS = [-333, -481, -222, -74];

const SidebarLeft = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {ICON_POSITIONS?.map((pos) => (
        <div
          key={pos}
          style={{
            width: ICON_SIZE,
            height: ICON_SIZE,
            backgroundImage: `url(${icon_left_sidebar.src})`,
            backgroundPosition: `0px ${pos}px`, // dùng pos từ array
            backgroundSize: "auto",
            backgroundRepeat: "no-repeat",
          }}
        />
      ))}
    </div>
  );
};

export default SidebarLeft;
