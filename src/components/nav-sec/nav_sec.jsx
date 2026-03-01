
import Navlinks from "./links_cont"
import Logo from "./logo"

function Navbar(){
    return(
        <div className="h-auto w-full  flex justify-between pt-13 absolute z-10">
          <Logo />
          <Navlinks />
        </div>
    )
}
export default Navbar