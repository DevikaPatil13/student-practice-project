import React from 'react';

const Login = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h3>Login Page</h3>
      <input type="text" placeholder="Username" /><br/><br/>
      <input type="password" placeholder="Password" /><br/><br/>
      <button>Login</button>
    </div>
  );
};

export default Login;