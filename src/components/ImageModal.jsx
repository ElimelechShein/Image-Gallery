import React from "react";

const ImageModal = ({ image, onClose }) => {
  if (!image) {
    return null;
  }

  const { user, views, downloads, likes, largeImageURL, tags } = image;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4 ">
      <div className="bg-white p-4 rounded-lg shadow-2xl relative w-full  max-w-lg ">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 text-3xl font-bold"
        >
          &times;
        </button>

        <img
          src={largeImageURL}
          alt={tags}
          className="w-full h-[300px] object-cover"
        />

        <div className="text-gray-800">
          <h2 className="text-xl font-bold mb-2 text-blue-500">
            from : {user}
          </h2>

          <div className="flex justify-around border-t pt-4 text-center">
            <div>
              <span className="block text-2xl font-bold text-blue-500">
                {views.toLocaleString()}
              </span>
              <span className="text-sm text-gray-500">Views</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-blue-500">
                {downloads.toLocaleString()}
              </span>
              <span className="text-sm text-gray-500">Downloads</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-blue-500">
                {likes.toLocaleString()}
              </span>
              <span className="text-sm text-gray-500">likes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
