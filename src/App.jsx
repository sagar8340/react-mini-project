
import Middle from "./components/middle_cont/middle"
import Navbar from "./components/nav-sec/nav_sec"

function App(){
    return (
        <>
        <div className="m-px-0 p-px-0 font-sans flex relative flex-row-reverse box-border">
              <Navbar />
              <Middle />
        </div>
        </>
    )
}
export default App