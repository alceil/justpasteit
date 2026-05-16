import xss from "xss";

export const EMPTY_EDITOR_CONTENT = "<p><br></p>";

const sanitizerOptions = {
  whiteList: {
    pre: ["class"],
    span: ["class"],
    p: [],
    br: [],
    strong: [],
    em: [],
    u: [],
    ul: [],
    li: [],
    ol: [],
    a: ["href", "rel", "target"],
  },
};

export const hasPasteContent = (content) => Boolean(content && content !== EMPTY_EDITOR_CONTENT);

export const sanitizePasteContent = (content) => xss(content || "", sanitizerOptions);
