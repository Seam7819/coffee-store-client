import icon01 from "../../public/icons/1.png"
import icon02 from "../../public/icons/2.png"
import icon03 from "../../public/icons/3.png"
import icon04 from "../../public/icons/4.png"
const About = () => {
    return (
        <div>
            <div className="bg-[#ECEAE3] p-7 flex justify-around items-center">
                <div className="text-black">
                    <img src={icon01} alt="" />
                    <h3 className="text-lg font-bold mt-1">
                        Awesome Aroma
                    </h3>
                    <p className="text-xs mt-1 text-slate-600">
                        You will definitely be a fan of the design <br /> & aroma of your coffee
                    </p>
                </div>
                <div className="text-black">
                    <img src={icon02} alt="" />
                    <h3 className="text-lg font-bold mt-1">
                        High Quality
                    </h3>
                    <p className="text-xs mt-1 text-slate-600">
                        We served the coffee to you maintaining <br /> the best quality
                    </p>
                </div>
                <div className="text-black">
                    <img src={icon03} alt="" />
                    <h3 className="text-lg font-bold mt-1">
                        Pure Grades
                    </h3>
                    <p className="text-xs mt-1 text-slate-600">
                        The coffee is made of the green coffee <br /> beans which you will love
                    </p>
                </div>
                <div className="text-black">
                    <img src={icon04} alt="" />
                    <h3 className="text-lg font-bold mt-1">
                        Proper Roasting
                    </h3>
                    <p className="text-xs mt-1">
                        Your coffee is brewed by first roasting <br /> the green coffee beans
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;