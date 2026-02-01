import React from "react";
const LightDisplay = ({ light }) => {
  return (
    <div>
      {light === "red" && (
        <div
          style={{
            width: "100px",
            height: "100px",
            backgroundColor: "red",
            borderRadius: "50%",
          }}
        >
          Red
        </div>
      )}
      {light === "green" && (
        <div
          style={{
            width: "100px",
            height: "100px",
            backgroundColor: "green",
            borderRadius: "50%",
          }}
        >
          Green
        </div>
      )}
      {light === "yellow" && (
        <div
          style={{
            width: "100px",
            height: "100px",
            backgroundColor: "yellow",
            borderRadius: "50%",
          }}
        >
          Yellow
        </div>
      )}
    </div>
  );
};

export default LightDisplay;
