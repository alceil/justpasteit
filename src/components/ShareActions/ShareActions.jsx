import React from "react";
import { ToastContainer } from "react-toastify";
import Button from "../Button/Button";
import style from "../SharePage/SharePage.module.css";
import { defaultToastConfig, toastStyle } from "../../config/toastConfig";

const ShareActions = ({ onCopy, onShare }) => (
  <div className={style.actions}>
    <Button name="Share" onClick={onShare} />
    <Button name="Copy" onClick={onCopy} />
    <ToastContainer
      {...defaultToastConfig}
      toastStyle={toastStyle("3rem")}
    />
  </div>
);

export default ShareActions;
