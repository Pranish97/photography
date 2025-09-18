import diwas from "../../assets/diwas.png";
import {Link} from "react-router"

const Home = () => {
  return (
    <div>
      <section
        className="relative w-full h-screen flex items-center text-white bg-cover bg-center mt-18"
        style={{
          backgroundImage: `url(${diwas})`,
        }}
      >
        <div className="relative z-10 px-8 md:px-32 font-montserrat mb-40">
          <h2 className="text-4xl md:text-6xl font-light">I&apos;am</h2>
          <h1 className="text-6xl md:text-8xl font-bold text-custom-green">
            Diwas
          </h1>

          <Link to="/portfolio">
            <button className="relative mt-6 px-4 py-2 text-white font-light group cursor-pointer">
              Portfolio
              <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full "></span>
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
