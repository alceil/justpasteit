import React, { useEffect, useState } from "react";
import style from "./Typing.module.css";
import hljs from "highlight.js";
import ReactQuill from "react-quill";
import Button from "../Button/Button";
import { editorModules } from "../../config/editorConfig";
import "react-quill/dist/quill.snow.css";
import "highlight.js/styles/atom-one-light.css";

const Typing = ({ handleInputChange, onSubmit }) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    hljs.configure({ useBR: false });
  }, []);

  useEffect(() => {
    handleInputChange(value);
  }, [handleInputChange, value]);

  return (
    <div>
      <div data-aos="fade-up">
        <div className={style.editor}>
          <ReactQuill
            modules={editorModules}
            className={style.textarea}
            theme="snow"
            value={value}
            onChange={setValue}
            placeholder="Start typing here!"
          />
        </div>
        <div className={style.share}>
          <Button name="Save" onClick={onSubmit} />
        </div>
      </div>
    </div>
  );
};

export default Typing;
