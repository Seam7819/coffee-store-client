import { Link, useLoaderData } from 'react-router-dom';
import Header from './Header';
import { FaArrowLeft } from 'react-icons/fa';


const CoffeeDetails = () => {

    const coffeeDetails = useLoaderData()
    console.log(coffeeDetails);

    return (
        <div className='max-w-screen-xl mx-auto'>
            <Header></Header>
            <Link to='/'>
                            <button className="mt-2 flex justify-center items-center gap-2 text-xl">
                                <FaArrowLeft></FaArrowLeft>  Back To Home
                            </button>
                        </Link>
            <div className='flex p-5 my-20 rounded-lg bg-[#F4F3F0] justify-center gap-8 items-center'>
                <img className='w-80 ' src={coffeeDetails.photoUrl
                } alt="" />
                <div className='text-black'>
                    <h1 className='text-2xl font-bold my-5'>Coffee Details</h1>
                    <h1 className='font-bold mb-3'>Name:  <span className='font-light'>{coffeeDetails.name}</span></h1>
                    <h1 className='font-bold mb-3'>Chef:  <span className='font-light'>{coffeeDetails.chefName}</span></h1>
                    <h1 className='font-bold mb-3'>Supplier:  <span className='font-light'>{coffeeDetails.supplier}</span></h1>
                    <h1 className='font-bold mb-3'>Taste:  <span className='font-light'>{coffeeDetails.taste}</span></h1>
                    <h1 className='font-bold mb-3'>Category:  <span className='font-light'>{coffeeDetails.category}</span></h1>
                    <h1 className='font-bold'>Details:  <span className='font-light'>{coffeeDetails.details}</span></h1>
                </div>
            </div>
        </div>
    );
};

export default CoffeeDetails;