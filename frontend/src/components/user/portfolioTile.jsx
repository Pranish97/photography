import { Fragment } from "react";
import { useNavigate } from "react-router";

const UserPortfolioTile = ({ portfolio }) => {
  const navigate = useNavigate()
  return (
    <Fragment>
      {portfolio && portfolio.length > 0 ? (
        portfolio.map((portfolioItem) => (
          <div className="relative group w-[370px] h-[550px] overflow-hidden cursor-pointer shadow-lg mt-2 mb-2" onClick={() =>navigate(`/portfolio/${portfolioItem._id}`)}>
            <img
              src={portfolioItem.portfolioImage}
              alt={portfolioItem.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h3 className="text-xl font-bold">{portfolioItem.title}</h3>
                <p className="text-sm mt-2">{portfolioItem.date}</p>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className=" text-white text-3xl font-semibold justify-center">No Portfolio Found!</div>
      )}
    </Fragment>
  );
};

export default UserPortfolioTile;
