import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { useNavigate } from "react-router-dom";

const AdminPortfolioTile = ({
  portfolio,
  setFormData,
  setCurrentEditedId,
  setOpenPortfolioSheet,
  handleDelete,
}) => {
  const navigate = useNavigate();

  return (
    <Card className="w-full max-w-sm mx-auto hover:scale-105">
      <div>
        <div onClick={() => navigate(`/admin/portfolio/${portfolio._id}`)} className="cursor-pointer">
        <div
          className="relative"
          
        >
          <img
            className="w-full h-[300px] object-cover rounded-t-lg"
            src={portfolio.portfolioImage}
            alt={portfolio.title}
          />
        </div>
        <CardContent>
          <div className="flex flex-col justify-between items-center mt-2 mb-2">
            <h2 className="text-xl font-bold">{portfolio.title}</h2>

            <span>{portfolio.date}</span>
          </div>
        </CardContent>
        </div>

        <CardFooter className="flex justify-between items-center">
          <Button
            onClick={() => {
              setCurrentEditedId(portfolio._id);
              setOpenPortfolioSheet(true);
              setFormData(portfolio);
            }}
            className="bg-custom-green hover:bg-custom-green-hover cursor-pointer"
          >
            Edit
          </Button>
          <Button
            onClick={() => handleDelete(portfolio._id)}
            className="bg-red-600 hover:bg-red-700 cursor-pointer"
          >
            Delete
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
};

export default AdminPortfolioTile;
