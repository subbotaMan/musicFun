import React from "react";

type PropsType = {
  bgImg: string;
  preloaderImg: string;
};

export const Preloader: React.FC<PropsType> = ({ bgImg, preloaderImg }) => {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Затемнение поверх фона */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Прелоадер поверх всего */}
      <div className="relative z-10">
        <img
          src={preloaderImg}
          alt="Загрузка треков"
          className="w-16 h-16 animate-spin opacity-90"
        />
      </div>
    </div>
  );
};
