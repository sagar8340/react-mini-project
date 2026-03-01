import { Bars3Icon } from "@heroicons/react/24/outline";
function Navlinks() {
    return (
        <div className="h-16 w-[40%]  p-3 flex justify-around items-center">
            <a href="#" className="hover:text-blue-500 text-2xl">About us</a>
            <a href="#" className="hover:text-blue-500 text-2xl">Our Work</a>
            <a href="#" className="hover:text-blue-500 text-2xl">Charity Hub</a>
            <button className=" bg-white px-6 py-2 hover:bg-gray-200 rounded-lg">
                <Bars3Icon className="h-6 w-6 text-black" />
            </button>
        </div>
    )
}
export default Navlinks