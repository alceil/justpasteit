import React from "react";
import { ToastContainer } from "react-toastify";
import Typing from "../Typing/Typing";
import { defaultToastConfig } from "../../config/toastConfig";

const HomePage = ({ handleInputChange, onSubmit }) => (
  <>
    <Typing handleInputChange={handleInputChange} onSubmit={onSubmit} />
    <ToastContainer
      {...defaultToastConfig}
      toastStyle={{
        paddingLeft: "5rem",
      }}
    />
  </>
);

export default HomePage;
