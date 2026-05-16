import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import copy from "copy-to-clipboard";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "highlight.js/styles/atom-one-light.css";
import Modal from "../Modal/Modal";
import ShareActions from "../ShareActions/ShareActions";
import ShareContent from "../ShareContent/ShareContent";
import { getPaste } from "../../services/pasteService";
import { sanitizePasteContent } from "../../utils/sanitizePasteContent";

const SharePage = () => {
  const { id } = useParams();
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const paste = await getPaste(id);
        setData(sanitizePasteContent(paste.content));
      } catch (error) {
        toast.error("Error : Unable to load text");
        console.error(error);
      }
    };

    fetchData();
  }, [id]);

  const notify = useCallback(() => {
    copy(data);
    toast("Text Copied Successfully 📋");
  }, [data]);

  return (
    <div>
      <ShareContent content={data} />
      <ShareActions onCopy={notify} onShare={() => setIsOpen(true)} />
      <Modal id={id} open={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
};

export default SharePage;
