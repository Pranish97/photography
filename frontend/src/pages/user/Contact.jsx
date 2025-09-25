
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../../store/user-slice/contact-slice";
import { toast } from "react-toastify";

const initialState = {
  name: "",
  email: "",
  message: "",
};
export default function Contact() {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addContact(formData)).then((data) => {
      if (data?.payload?.success) {
        toast.success(data.payload.message);
        setFormData(initialState);
      }
    });
  };
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 font-montserrat">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl w-full">
        <div>
          <h1 className="text-4xl font-bold mb-6">
            Contact <span className="text-custom-green">Me</span>
          </h1>

          <div className="space-y-4 text-gray-300">
            <div>
              <p className="font-semibold text-white">Address</p>
              <p>507-495 Flatbush Ave</p>
              <p>New York, Brooklyn, NY 11225</p>
            </div>

            <div>
              <p className="font-semibold text-white">Email</p>
              <p>me@example.com</p>
            </div>

            <div>
              <p className="font-semibold text-white">Phone</p>
              <p>+1 415 500 7665</p>
            </div>
          </div>

          <div className="flex gap-4 mt-6 text-xl">
            <a href="#" className="hover:text-custom-green ">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-custom-green ">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-custom-green ">
              <FaTiktok />
            </a>
          </div>
        </div>

        <Card className="bg-neutral-900 border border-custom-green shadow-xl">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Send me a Message</h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <Input
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="bg-black border-gray-700 text-white"
              />
              <Input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="bg-black border-gray-700 text-white"
              />
              <Textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="bg-black border-gray-700 text-white"
              />
              <Button
                type="submit"
                className="w-full bg-custom-green hover:bg-custom-green-hover text-black font-bold cursor-pointer"
              >
                SEND MESSAGE
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
