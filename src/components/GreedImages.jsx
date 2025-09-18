import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Cards from './Cards';
import ImageModal from './ImageModal';


const GreedImages = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    
// Retrieving data from the global Redux store
const imagesData = useSelector((myStore) => myStore.dataSlice.data);
console.log(imagesData)
    const images = imagesData || []; 

    const handleOpenModal = (image) => {
        setSelectedImage(image);
    };

    const handleCloseModal = () => {
        setSelectedImage(null);
    };

    if (images.length === 0) {
        return <div className="text-center mt-10 text-gray-500">No images found.</div>;
    }

    return (
        <div className='flex flex-col items-center p-8'>
           
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 w-full max-w-4xl p-1">
                {images.map((item) => (
                    <div key={item.id} className="flex justify-center">
                        <Cards image={item} onImageClick={handleOpenModal} />
                    </div>
                ))}
            </div>

            {selectedImage && (
                <ImageModal image={selectedImage} onClose={handleCloseModal} />
            )}
        </div>
    );
};

export default GreedImages;


