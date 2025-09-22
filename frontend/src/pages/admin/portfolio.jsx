import React, { Fragment, useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Plus } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../../components/ui/sheet";
import CommonForm from "../../components/common/form";
import { addPortfolioFormElements } from "../../config";
import ImageUpload from "../../components/admin/image-uploader";
import { useDispatch, useSelector } from "react-redux";
import {
  addPortfolio,
  deletePortfolio,
  editPortfolio,
  getAllPortfolio,
} from "../../store/admin-slice/portfolio-slice";
import { toast } from "react-toastify";
import AdminPortfolioTile from "../../components/admin/portfolioTile";

const initialState = {
  portfolioImage: null,
  title: "",
  date: "",
};

const AdminPortfolio = () => {
  const [openPortfolioSheet, setOpenPortfolioSheet] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const [currentEditedId, setCurrentEditedId] = useState(null);
  const dispatch = useDispatch();
  const { portfolioList } = useSelector((state) => state.adminPortfolio);

  function onSubmit(e) {
    e.preventDefault();
    if (currentEditedId !== null) {
      dispatch(editPortfolio({id: currentEditedId, formData})).then((data) => {
        if(data?.payload?.success){
          toast.success(data.payload.message)
          setFormData(initialState)
          setOpenPortfolioSheet(false)
          setCurrentEditedId(null)
          dispatch(getAllPortfolio())
        }
      });
    } else {
      dispatch(
        addPortfolio({
          ...formData,
          portfolioImage: uploadedImageUrl,
        })
      ).then((data) => {
        if (data?.payload?.success) {
          dispatch(getAllPortfolio());
          setOpenPortfolioSheet(false);
          setImageFile(null);
          toast.success(data.payload.message);
          setFormData(initialState);
        }
      });
    }
  }

  function handleDelete(id) {
    dispatch(deletePortfolio(id)).then((data) => {
      if (data?.payload?.success) {
        toast.success(data.payload.message);
        dispatch(getAllPortfolio());
      }
    });
  }
  console.log(formData, "formdata");

  useEffect(() => {
    dispatch(getAllPortfolio());
  }, [dispatch]);

  console.log(portfolioList, "portfolioList");
  return (
    <Fragment>
      <div className="mb-5 w-full flex justify-end">
        <Button
          className="cursor-pointer bg-custom-green hover:bg-custom-green-hover"
          onClick={() => setOpenPortfolioSheet(true)}
        >
          <Plus /> Add New Portfolio
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
        {portfolioList && portfolioList.length > 0
          ? portfolioList.map((portfolioItem) => (
              <AdminPortfolioTile
                setCurrentEditedId={setCurrentEditedId}
                setOpenPortfolioSheet={setOpenPortfolioSheet}
                setFormData={setFormData}
                portfolio={portfolioItem}
                handleDelete={handleDelete}
              />
            ))
          : null}
      </div>

      <Sheet
        open={openPortfolioSheet}
        onOpenChange={() => {
          setOpenPortfolioSheet(false);
          setCurrentEditedId(null);
          setFormData(initialState);
        }}
      >
        <SheetContent side="right" className="overflow-auto px-6">
          <SheetHeader>
            <SheetTitle>
              {currentEditedId !==null ? "Edit Portfoilo" : "Add Portfolio"}
            </SheetTitle>
          </SheetHeader>

          <ImageUpload
            file={imageFile}
            setFile={setImageFile}
            uploadedImageUrl={uploadedImageUrl}
            setUploadedImageUrl={setUploadedImageUrl}
            setImageLoading={setImageLoading}
            imageLoading={imageLoading}
            isEditMode={currentEditedId !== null}
          />

          <div className="py-6">
            <CommonForm
              formContorls={addPortfolioFormElements}
              formData={formData}
              setFormData={setFormData}
              buttonText={currentEditedId !== null ? "Edit Portfolio" : "Add Portfolio"}
              onSubmit={onSubmit}
              isDisable={imageLoading}
            />
          </div>
        </SheetContent>
      </Sheet>
    </Fragment>
  );
};

export default AdminPortfolio;
