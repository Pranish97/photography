import { Fragment, useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { ArrowLeft, Plus } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import ImageUpload from "../../components/admin/image-uploader";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../../components/ui/sheet";
import { useDispatch, useSelector } from "react-redux";
import {
  addPortfolioImage,
  deletePortfolioImage,
  getPortfolioImages,
} from "../../store/admin-slice/portfolio-image-slice";
import { toast } from "react-toastify";
import AdminPortfolioImageTile from "../../components/admin/portfolioImageTile";

const AdminPortfolioImage = () => {
  const navigate = useNavigate();
  const [openPortfolioImageSheet, setOpenPortfolioImageSheet] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const dispatch = useDispatch();
  const { imageList } = useSelector((state) => state.adminPortfolioImage);
  const { id } = useParams();

  function onSubmit(e) {
    e.preventDefault();
    dispatch(addPortfolioImage({ id, imageUrl: uploadedImageUrl })).then(
      (data) => {
        if (data?.payload?.success) {
          toast.success(data.payload.message);
          dispatch(getPortfolioImages(id));
          setImageFile(null);
          setOpenPortfolioImageSheet(false);
        }
      }
    );
  }

  function handleDelete(imageId){
    dispatch(deletePortfolioImage(imageId)).then((data)=>{
      if(data?.payload?.success){
        toast.success(data.payload.message)
        dispatch(getPortfolioImages(id))
      }
    })
  }

  useEffect(() => {
    dispatch(getPortfolioImages(id));
  }, [dispatch]);

  console.log(imageList, "image");

  return (
    <Fragment>
      <div className="flex items-center">
        <div
          className="mb-5 w-full flex justify-start font-semibold text-lg gap-2 hover:underline cursor-pointer"
          onClick={() => navigate("/admin/portfolio")}
        >
          <ArrowLeft />
          Back
        </div>
        <div className="mb-5 w-full flex justify-end">
          <Button
            className="cursor-pointer bg-custom-green hover:bg-custom-green-hover"
            onClick={() => setOpenPortfolioImageSheet(true)}
          >
            <Plus /> Add New Image
          </Button>
        </div>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 max-w-6xl mx-auto p-4">
        {imageList.map((image) => (
          <AdminPortfolioImageTile image={image} handleDelete={handleDelete}/>
        ))}
      </div>

      <Sheet
        open={openPortfolioImageSheet}
        onOpenChange={() => {
          setOpenPortfolioImageSheet(false);
        }}
      >
        <SheetContent side="right" className="overflow-auto px-6">
          <SheetHeader>
            <SheetTitle>Add Portfolio Image</SheetTitle>
          </SheetHeader>

          <ImageUpload
            file={imageFile}
            setFile={setImageFile}
            uploadedImageUrl={uploadedImageUrl}
            setUploadedImageUrl={setUploadedImageUrl}
            setImageLoading={setImageLoading}
            imageLoading={imageLoading}
          />
          <Button
            disabled={imageLoading}
            onClick={onSubmit}
            className="mt-10 w-full bg-custom-green hover:bg-custom-green-hover cursor-pointer"
            type="submit"
          >
            Add Image
          </Button>
        </SheetContent>
      </Sheet>
    </Fragment>
  );
};

export default AdminPortfolioImage;
