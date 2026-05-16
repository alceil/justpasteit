import React, { useCallback, useState } from "react";
import { Route, Switch, useHistory, withRouter } from "react-router-dom";
import { toast } from "react-toastify";
import useDarkMode from "use-dark-mode";
import Header from "../Header/Header";
import HomePage from "../HomePage/HomePage";
import SharePage from "../SharePage/SharePage";
import ToggleDarkMode from "../ToggleDarkMode/ToggleDarkMode";
import { createPaste } from "../../services/pasteService";
import { hasPasteContent } from "../../utils/sanitizePasteContent";
import style from "./App.module.css";

const App = () => {
  const history = useHistory();
  const [shareText, setShareText] = useState("");
  const darkMode = useDarkMode(false);

  const handleInputChange = useCallback((inputValue) => {
    setShareText(inputValue);
  }, []);

  const onSubmit = async () => {
    if (!hasPasteContent(shareText)) {
      toast.error("Error : Empty Text");
      return;
    }

    try {
      const paste = await createPaste(shareText);
      history.push(`/${paste._id}`);
    } catch (error) {
      toast.error("Error : Unable to save text");
      console.error(error);
    }
  };

  return (
    <div>
      <Header headTitle="Just Pasteit" />
      <ToggleDarkMode darkMode={darkMode} />
      <Switch>
        <Route exact path="/">
          <HomePage handleInputChange={handleInputChange} onSubmit={onSubmit} />
        </Route>
        <Route exact path="/:id">
          <SharePage />
        </Route>
      </Switch>
      <div className={style.container} />
    </div>
  );
};

export default withRouter(App);
