import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { AiOutlineEye } from "react-icons/ai";

const UserPortfolioImageTile = ({ images }) => {
  const [index, setIndex] = useState(-1);

  console.log(images, "image")

  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-4">
      {images && images.length > 0 && (
        images.map((image) => (
          <div
            key={image._id}
            className="break-inside-avoid mb-4 relative group overflow-hidden rounded-lg shadow-sm cursor-pointer"
            onClick={() => setIndex(images.indexOf(image))}
          >
            <img
              src={image.imageUrl}
              alt="Portfolio"
              className="w-full h-full object-cover transform transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300">
              <AiOutlineEye className="w-10 h-10 text-white" />
            </div>
          </div>
        ))
      ) }

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={(images).map((img) => ({ src: img.imageUrl }))}
      />
    </div>
  );
};

export default UserPortfolioImageTile;
