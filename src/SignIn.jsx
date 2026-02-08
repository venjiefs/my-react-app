import { useState } from 'react';
import LandingPage from './Landingpage'; 
import './signin.css';
import './signup.css';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState([]); 
  
  const [formData, setFormData] = useState({
    email: '', 
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isLogin) {
      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }
      const userExists = registeredUsers.find(u => u.email === formData.email);
      if (userExists) {
        alert("This email is already registered!");
        return;
      }

   
      const newUser = { email: formData.email, password: formData.password };
      setRegisteredUsers([...registeredUsers, newUser]);
      
      alert("Registration successful! Now please login.");
      setIsLogin(true);
      setFormData({ email: '', password: '', confirmPassword: '' }); 

    } else {
     
      const user = registeredUsers.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (user) {
        setIsLoggedIn(true);
      } else {
        alert("Invalid email or password! You must sign up first.");
      }
    }
  };

  if (isLoggedIn) {
    return <LandingPage userEmail={formData.email} onLogout={() => setIsLoggedIn(false)} />;
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" name="email" required 
              onChange={handleInputChange} value={formData.email} 
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" name="password" required 
              onChange={handleInputChange} value={formData.password} 
            />
          </div>

          {!isLogin && (
            <div className="input-group">
              <label>Confirm Password</label>
              <input 
                type="password" name="confirmPassword" required 
                onChange={handleInputChange} value={formData.confirmPassword} 
              />
            </div>
          )}

          <button type="submit" className="auth-btn">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p className="toggle-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)} style={{cursor: 'pointer', color: '#646cff', marginLeft: '5px'}}>
            {isLogin ? ' Sign Up here' : ' Login here'}
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;