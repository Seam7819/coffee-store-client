import Header from "../Components/Header";
import Banner from "../Components/Banner";
import About from "../Components/About";
import { Link } from "react-router-dom";
import { TbCoffee } from "react-icons/tb";


const Home = () => {
    return (
        <div className="max-w-screen-xl mx-auto">
            <header>
                <Header></Header>
            </header>


            {/* banner section  */}
            <div>
                <Banner></Banner>
            </div>

            {/* About section */}
            <div>
                <About></About>
            </div>


            {/* coffee card section */}
            <div className="my-16">
                <p className="text-center">
                    --- Sip & Savor ---
                </p>
                <h1 className="text-3xl font-bold text-center my-3">
                    Our Popular Products
                </h1>
                <div className="flex justify-center mt-6">
                    <Link className="btn bg-[#E3B577]" to='/addCoffee'>
                    Add Coffee <TbCoffee></TbCoffee>
                </Link>
                </div>
            </div>

        </div>
    );
};

export default Home;