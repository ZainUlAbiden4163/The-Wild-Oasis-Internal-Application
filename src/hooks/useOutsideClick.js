import { useEffect, useRef } from "react";

function useOutsideClick(handler, listenCapturing = true) {
  const refElement = useRef();
  useEffect(
    function () {
      function handleClick(e) {
        if (refElement.current && !refElement.current.contains(e.target)) {
          handler();
        }
      }

      document.addEventListener("click", handleClick, listenCapturing);

      return () =>
        document.removeEventListener("click", handleClick, listenCapturing);
    },
    [handler, listenCapturing]
  );
  return { refElement };
}

export default useOutsideClick;
