import React from "react";

const Cards = ({ image, onImageClick }) => {
  if (!image) {
    return null;
  }

  const { webformatURL } = image;

  return (
    <button
      onClick={() => onImageClick(image)}
      className="p-0 border-none bg-transparent cursor-pointer"
    >
      <div className="max-w-sm w-56 h-56 rounded-lg overflow-hidden shadow-xl m-4  transition-transform transform hover:scale-105">
        <img
          src={webformatURL}
          alt={""}
          className="w-full h-full object-cover"
        />
      </div>
    </button>
  );
};

export default Cards;
