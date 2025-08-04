import Header from "../Components/Header";
import Banner from "../Components/Banner";
import About from "../Components/About";
import { Link, useLoaderData } from "react-router-dom";
import { TbCoffee } from "react-icons/tb";
import Card from "../Components/Card";


const Home = () => {

    const coffeeData = useLoaderData()
    console.log(coffeeData);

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


            {/* coffee Add section */}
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

            
            {/* coffee card section  */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {
                    coffeeData.map(coffee => <Card coffee={coffee} key={coffee._id}></Card>)
                }
            </div>

        </div>
    );
};

export default Home;