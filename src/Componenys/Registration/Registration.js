import './Registration.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Registration() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

    function validate() {
        if (check()) {
            navigate('/login');
        }
    }

    function check() {
        if (name === "" || email === "" || password === "" || confirmPassword === "") {
            alert("All fields are required");
            return false;
        }
        if(!email.includes('@')){
            alert("invalid email");
            return false;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return false;
        }

        return true;
    }

    return (
        <>
            <div id='registrationbox'>
                <input type='text' placeholder='Username'  className='input' value={name} onChange={(e) => setName(e.target.value)}/><br></br>
                <input type="email" placeholder="Email"   className="input"   value={email} onChange={(e) => setEmail(e.target.value)}/><br></br>
                <input type="password" placeholder="Password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} /><br></br>
                <input type="password" placeholder="Re-Enter Password"  className="input" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} /><br></br>
                <button type="submit" id='registerbtn' onClick={validate}>Register</button><br></br>
                <p>Aleady have a account?<Link to='/login'>Login</Link></p>

            </div>
        </>
    );
}
