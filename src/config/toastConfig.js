export const defaultToastConfig = {
  position: "bottom-center",
  autoClose: 1000,
  hideProgressBar: true,
  newestOnTop: false,
  closeOnClick: true,
  rtl: false,
  pauseOnFocusLoss: true,
  draggable: true,
  pauseOnHover: true,
};

export const toastStyle = (paddingLeft) => ({
  color: "black",
  paddingLeft,
});
