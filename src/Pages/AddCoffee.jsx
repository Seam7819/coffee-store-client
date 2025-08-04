import { Link } from "react-router-dom";
import Header from "../Components/Header";
import { FaArrowLeft } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddCoffee = () => {



    const handleAddCoffee = e => {
        e.preventDefault()
        const form = e.target;
        const name = form.name.value;
        const chefName = form.chefName.value;
        const supplier = form.supplier.value;
        const taste = form.taste.value;
        const category = form.category.value;
        const details = form.details.value;
        const photoUrl = form.photoUrl.value;
        const addCoffee = {
            name, chefName, supplier, taste, category, details, photoUrl
        }
        console.log(addCoffee);
        fetch('http://localhost:5000/addCoffee', {
            method: "POST",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(addCoffee)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.insertedId) {
                    toast.success('Coffee Added Successfully!', {
                        position: "top-right",
                        autoClose: 5000,
                        hideProgressBar: false,
                        closeOnClick: false,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                    });
                    
                }
                form.reset()
            })


    }



    return (
        <div className="max-w-screen-xl mx-auto">
            <header>
                <Header></Header>
            </header>
            <Link to='/'>
                <button className="mt-2 ml-2 flex justify-center items-center gap-2 text-xl">
                    <FaArrowLeft></FaArrowLeft>  Back To Home
                </button>
            </Link>

            <div className=" bg-[#F4F3F0] p-10 mt-10">
                <h1 className='text-3xl font-extrabold text-center mb-5 text-black'>Add New Coffee</h1>
                <p className="text-center mb-5 text-slate-600">
                    It is a long established fact that a reader will be distraceted by the readable content of a page when looking at <br /> its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed <br /> to using Content here.
                </p>
                <form onSubmit={handleAddCoffee}>
                    <div className="flex gap-5">
                        <div className="form-control md:w-1/2">
                            <p className="my-1 text-black">Name</p>
                            <input type="text" name="name" placeholder="Enter coffee name" className="input input-bordered w-full" required />
                        </div>
                        <div className="form-control md:w-1/2">
                            <p className="my-1 text-black">Chef</p>
                            <input type="text" name="chefName" placeholder="Enter chef name" className="input input-bordered w-full" required />
                        </div>
                    </div>
                    <div className="flex gap-5">
                        <div className="form-control md:w-1/2">
                            <p className="my-1 text-black">Supplier</p>
                            <input type="text" name="supplier" placeholder="Enter supplier name" className="input input-bordered w-full" required />
                        </div>
                        <div className="form-control md:w-1/2">
                            <p className="my-1 text-black">Taste</p>
                            <input type="text" name="taste" placeholder="Enter coffee taste" className="input input-bordered w-full" required />
                        </div>
                    </div>
                    <div className="flex gap-5">
                        <div className="form-control md:w-1/2">
                            <p className="my-1 text-black">Category</p>
                            <input type="text" name="category" placeholder="Enter  category" className="input input-bordered w-full" required />
                        </div>
                        <div className="form-control md:w-1/2">
                            <p className="my-1 text-black">Details</p>
                            <input type="text" name="details" placeholder="Enter coffee details" className="input input-bordered w-full" required />
                        </div>
                    </div>
                    <div>
                        <div className="form-control">
                            <p className="my-1 text-black">Photo Url</p>
                            <input type="text" name="photoUrl" placeholder="Enter Photo Url" className="input input-bordered w-full" required />
                        </div>
                        <div className="mt-3">
                            <input className="btn bg-[#D2B48C] w-full" type="submit" value="Add Coffee" />
                            <ToastContainer
                        position="top-right"
                        autoClose={5000}
                        hideProgressBar={false}
                        newestOnTop={false}
                        closeOnClick={false}
                        rtl={false}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                        theme="light"

                    />
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCoffee;