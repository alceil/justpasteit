import React from "react";
import "./Modal.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CopyToClipboard } from "react-copy-to-clipboard";
import Button from "../Button/Button";
import { defaultToastConfig, toastStyle } from "../../config/toastConfig";
import { getShareUrl } from "../../utils/shareUrl";

const MODAL_STYLES = {
  position: "fixed",
  width: "50%",
  top: "50%",
  left: "50%",
  border: "50px",
  transform: "translate(-50%, -50%)",
  backgroundColor: "var(--bg-color)",
  padding: "50px",
  zIndex: 1000,
};

const OVERLAY_STYLES = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, .7)",
  zIndex: 1000,
};

const Modal = ({ id, open, onClose }) => {
  if (!open) return null;

  const url = getShareUrl(id);
  const notify = () => toast("Link Copied📋");

  return (
    <>
      <ToastContainer
        {...defaultToastConfig}
        toastStyle={toastStyle("6rem")}
        newestOnTop
      />
      <div style={OVERLAY_STYLES} />
      <div style={MODAL_STYLES}>
        <div className="modalTitle">
          <h1 className="h1">Share it on Social Media📱</h1>
        </div>
        <div className="textarea_exp">
          <p className="link">{url}</p>
        </div>

        <div className="modalbutton">
          <Button name="Close" onClick={onClose} color="red" />

          <CopyToClipboard text={url}>
            <Button name="Copy" onClick={notify} />
          </CopyToClipboard>
        </div>
      </div>
    </>
  );
};

export default Modal;
