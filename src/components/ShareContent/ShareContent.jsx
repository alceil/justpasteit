import React from "react";
import style from "../SharePage/SharePage.module.css";

const ShareContent = ({ content }) => (
  <div className={style.textarea_exp}>
    <p dangerouslySetInnerHTML={{ __html: content }} />
  </div>
);

export default ShareContent;
