import {BrowserRouter,Link, Routes,Route} from 'react-router-dom';
import Products from '../Products/Products';
import './Navbar.css'
import logo from './logo.png';
import Home from '../Home/Home';
import Login from '../Login/Login';

export default function Navbar(){
    return(
        <>


        
        <header>
            <div>
                <h3>My Website</h3>
            <nav>
            <Link to='/'><button>Home</button></Link>
            <Link to='/products'><button>Products</button></Link>
            <Link to='/orders'><button>Orders</button></Link>
            <Link to='/cart'><button>Cart</button></Link>
            <Link to='/contact'><button>Contact</button></Link>
            
            <Link to='/login'><button>Login</button></Link>
            <Link to='/Register'><button>Registration</button></Link>
            <Link to='/logout'><button>Logout</button></Link>
            </nav>
            </div>
            </header>
            



     
        
        
        </>
    );
};