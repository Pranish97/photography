const AdminPortfolioImageTile = ({ image, handleDelete }) => {
  return (
    <div key={image._id} className="break-inside-avoid mb-4 relative group">
      <img
        src={image.imageUrl}
        alt=""
        className="w-full rounded-lg shadow-sm hover:opacity-90 transition"
      />
      <button
        onClick={() => handleDelete(image._id)}
        className="absolute top-2 right-2 bg-red-600 text-white text-sm px-2 py-1 rounded-lg cursor-pointer hover:bg-red-900 opacity-0 group-hover:opacity-100 transition"
      >
        Delete
      </button>
    </div>
  );
};

export default AdminPortfolioImageTile;
