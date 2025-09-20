import React, { Fragment, useState } from "react";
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

const initialState = {
  portfolioImage: null,
  title: "",
  data: "",
};

const AdminPortfolio = () => {
  const [openPortfolioSheet, setOpenPortfolioSheet] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");

  function onSubmit() {}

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

      <div className="grid gap-4 md:grid-col-3 lg:grid-col-4"></div>

      <Sheet
        open={openPortfolioSheet}
        onOpenChange={() => {
          setOpenPortfolioSheet(false);
        }}
      >
        <SheetContent side="right" className="overflow-auto px-6">
          <SheetHeader>
            <SheetTitle>Add New Portfoilo</SheetTitle>
          </SheetHeader>

          <ImageUpload
            file={imageFile}
            setFile={setImageFile}
            uploadedImageUrl={uploadedImageUrl}
            setUploadedImageUrl={setUploadedImageUrl}
          />

          <div className="py-6">
            <CommonForm
              formContorls={addPortfolioFormElements}
              formData={formData}
              setFormData={setFormData}
              buttonText={"Add Portfolio"}
              onSubmit={onSubmit}
            />
          </div>
        </SheetContent>
      </Sheet>
    </Fragment>
  );
};

export default AdminPortfolio;
