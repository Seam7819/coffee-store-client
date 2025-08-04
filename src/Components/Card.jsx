import { FaEye } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { Link } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import Swal from "sweetalert2";


const Card = ({ coffee }) => {

    const { _id, name, chefName } = coffee;
    

    const handleDelete = _id => {
        console.log(_id);
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`http://localhost:5000/addCoffee/${_id}`, {
                    method: "DELETE",

                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                            
                        }

                    })
            }
        });
    }

    return (
        <div className="bg-[#F5F4F1] p-5 mb-10 rounded-lg">
            <div className="flex  justify-around items-center">
                <img className="w-48 h-56" src={coffee.photoUrl} alt="" />
                <div className="text-black">
                    <h1 className="font-bold my-2">Name : <span className="text-sm font-normal text-slate-600">{name}</span></h1>
                    <h1 className="font-bold my-2">Chef : <span className="text-sm font-normal text-slate-600">{chefName}</span></h1>
                    <h1 className="font-bold my-2">Price : <span className="text-sm font-normal text-slate-600">890Taka</span></h1>
                </div>
                <div className="flex flex-col gap-3">
                    <Link className="bg-[#D2B48C] p-2 rounded-lg" to={`/addCoffee/${_id}`}>
                        <FaEye />
                    </Link>
                    <Link to={`/updateCoffee/${_id}`}>
                        <button className="bg-[#3C393B] p-2 rounded-lg"><FaPen /></button>
                    </Link>

                    <button onClick={() => handleDelete(_id)} className="bg-[#EA4744] p-2 rounded-lg">
                        <MdDelete />
                    </button>

                </div>
            </div>
        </div>
    );
};

export default Card;