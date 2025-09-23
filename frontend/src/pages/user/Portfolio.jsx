import { useEffect } from "react";
import UserPortfolioTile from "../../components/user/portfolioTile";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllPortfolio } from "../../store/user-slice/portfolio-slice";

const Portfolio = () => {
  const dispatch = useDispatch();
  const { portfolioList } = useSelector((state) => state.userPortfolio);

  useEffect(() => {
    dispatch(fetchAllPortfolio())
  },[dispatch])
  return (
    <div className="bg-black min-h-screen">
      <div className="mt-18 mx-auto w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 justify-items-center bg-black">
        <UserPortfolioTile portfolio={portfolioList} />
      </div>
    </div>
  );
};

export default Portfolio;
