import { useState } from "react";
import CommonForm from "../../components/common/form";
import { loginFormControls } from "../../config";
import { useDispatch } from "react-redux";
import { login } from "../../store/auth-slice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const initialState = {
  email: "",
  password: "",
};

const AuthLogin = () => {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();


  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData)).then((data) => {
      console.log(data)
      if(data?.payload?.success){
        toast.success(data.payload.message)
      }else{
        toast.error(data.payload.message)
      }
    });
  };

  console.log(formData);
  return (
    <div className="flex items-center justify-center bg-gray-100 w-[400px] shadow font-montserrat">
      <div className="w-full  bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-center mb-4">
          <div className="w-10 h-10 bg-custom-green text-white flex items-center justify-center rounded-md">
            <span className="font-bold">DW</span>
          </div>
        </div>

        <h2 className="text-center text-2xl font-semibold mb-10 ">
          Login to Admin Panel
        </h2>

        <CommonForm
          formContorls={loginFormControls}
          formData={formData}
          setFormData={setFormData}
          onSubmit={onSubmit}
          buttonText={"Login"}
        />
      </div>
    </div>
  );
};

export default AuthLogin;
