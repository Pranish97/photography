import { useDispatch, useSelector } from "react-redux";
import Loading from "../../components/loading";
import { fetchPortfolioImage } from "../../store/user-slice/portfolio-image-slice";
import { useParams } from "react-router";
import { useEffect } from "react";
import UserPortfolioImageTile from "../../components/user/portfolioImageTile";

const PortfolioImages = () => {
  const dispatch = useDispatch();
  const { images, isLoading } = useSelector((state) => state.userPortfolioImage);
  const { id } = useParams();

  useEffect(() => {
    dispatch(fetchPortfolioImage(id));
  }, [dispatch, id]);

  return (
    <div className="bg-black min-h-screen mt-18">
      <div className="max-w-6xl mx-auto p-4">
        {isLoading ? (
          <Loading />
        ) : images && images.length > 0 ? (
          <UserPortfolioImageTile images={images} /> 
        ) : (
          <div className="text-white text-center w-full text-xl font-semibold">No Images Found!</div>
        )}
      </div>
    </div>
  );
};


export default PortfolioImages;