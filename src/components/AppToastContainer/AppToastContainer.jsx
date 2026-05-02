import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AppToastContainer = ({
  color,
  paddingLeft,
  newestOnTop = false,
  ...props
}) => {
  const toastStyle = {
    ...(color ? { color } : {}),
    ...(paddingLeft ? { paddingLeft } : {}),
  };

  return (
    <ToastContainer
      toastStyle={toastStyle}
      position="bottom-center"
      autoClose={1000}
      hideProgressBar
      newestOnTop={newestOnTop}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      {...props}
    />
  );
};

export default AppToastContainer;
