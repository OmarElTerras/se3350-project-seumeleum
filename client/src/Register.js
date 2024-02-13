import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [newsletter, setnewsletter] = useState('No')

    const handleSubmit = (event) => {
        event.preventDefault();
        fetch('http://localhost:3000/api/authorize/register', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, email, password, newsletter }),
})
.then(response => {
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.text().then(text => {
        try {
            return JSON.parse(text);
        } catch {
            throw new Error('Response was not valid JSON.');
        }
    });
})        //.then(data => {
          //  alert(`Registration successful! Verification link: ${data.verificationLink}`);
            //console.log('Success:', data);
            //navigate('/verify');
        //})
        .catch(error => {
            console.error('Registration error:', error);
        });
    };


    return (
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
            />
            <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
            />
            <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
            />
            <label>
                Sign up for newslettes?
            <input
                type='checkbox'
                checked = {newsletter === 'Yes'}
                onChange = {(e) => setnewsletter(e.target.checked ? 'Yes' : 'No')}
            />
            </label>

            <button type="submit">Register</button>
        </form>
    );
};

export default Register;