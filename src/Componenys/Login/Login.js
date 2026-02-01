
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login() {
    
    const navigate = useNavigate();

    function validate() {
        const email=document.getElementById("email").value;
        const password=document.getElementById("password").value;
        if (email === "" || password === "") {
            alert("Please enter the credentials");
        }

        if (email === 'basha@gmail.com' && password === '123456') {
            navigate("/home"); 
        } else {
            alert("Invalid Email / Password");
        }
    }

    return (
        <div id="loginbox">
            <input type="email"  placeholder="Email" className="input"   id='email'/><br></br>

            <input type="password"   placeholder="Password"  className="input"  id='password'/><br></br>

            <button type="button" id='loginbtn' onClick={validate}>Login</button><br></br>
            <p>didn't have a accout yet?<Link to='/register'>register</Link></p>
        </div>
    );
}
