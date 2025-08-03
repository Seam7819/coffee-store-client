import bgImage from "../../public/more/6.jpeg"
import { Link } from "react-router-dom";


const Banner = () => {
    return (
        <div>
            <main className="bg-cover  flex  items-center opacity-80  bg-center min-h-screen text-white"
                style={{ backgroundImage: `url(${bgImage})` }}>
                <div className="ml-20 ">
                    <h1 className="text-3xl font-bold mb-5">
                        Would you like a Cup of Delicious Coffee?
                    </h1>
                    <p className="mb-5 text-sm">
                        It's coffee time - Sip & Savor - Relaxation in every sip! Get the nostalgia back!! Your companion of <br />every moment!!! Enjoy the beautiful moments and make them memorable.
                    </p>
                    <Link className="btn bg-[#E3B577]" to='https://en.wikipedia.org/wiki/Coffee'>
                        Learn More
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default Banner;