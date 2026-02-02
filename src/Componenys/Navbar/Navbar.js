import { Link } from 'react-router-dom';
import './Navbar.css'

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
            <Link to='/register'><button>Registration</button></Link>
            <Link to='/logout'><button>Logout</button></Link>
            </nav>
            </div>
            </header>
            



     
        
        
        </>
    );
};