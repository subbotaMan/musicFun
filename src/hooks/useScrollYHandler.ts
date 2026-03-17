import { useEffect, useState } from "react";

export const useScrollYHandler = () => {
  const [scrollY, setScrollY] = useState<number>(0);

  useEffect(() => {
    const handleScrollY = () => setScrollY(window.scrollY);

    window.addEventListener("scroll", handleScrollY);

    handleScrollY();

    return () => {
      window.removeEventListener("scroll", handleScrollY);
    };
  }, []);

  return scrollY;
};
