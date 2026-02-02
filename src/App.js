import { BrowserRouter } from "react-router-dom";
import Landing from "./Componenys/Landing/Landing";
import Link from "./Componenys/Link/Link";
import Footer from "./Componenys/Footer/Footer";


export default  function App() {
  return (
    <>
    <BrowserRouter>
    <Landing/>
    <Link/>
    <Footer/>
    </BrowserRouter>
    </>
  );
}


  