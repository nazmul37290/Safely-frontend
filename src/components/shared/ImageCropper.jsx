import { useCallback, useState } from "react";
import Cropper from "react-easy-crop";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { getCroppedImg } from "../../utils/imageCropperUtils";

const ImageCropper = ({ image, setCroppedFile, aspectRatio = 1 }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const onCropCompleteInternal = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);
  const handleCrop = async () => {
    const croppedImage = await getCroppedImg(image, croppedAreaPixels);
    const croppedFile = new File([croppedImage], "cropped-image.jpg", {
      type: "image/jpeg",
    });
    setCroppedFile(croppedFile);
    toast.success("Image cropped and ready for upload!");
  };
  return (
    <>
      <div className="mt-4 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px]  relative">
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={aspectRatio} // square, others will be written like  16 / 9
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropCompleteInternal}
        />
      </div>
      <button className=" btn btn-ghost " type="button" onClick={handleCrop}>
        Crop & Upload
      </button>
    </>
  );
};

ImageCropper.propTypes = {
  image: PropTypes.string.isRequired,
  setCroppedFile: PropTypes.func.isRequired,
  aspectRatio: PropTypes.number,
};

export default ImageCropper;
