import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  return (
    <div style={{ padding: '1rem' }}>
      <h1>Login Page</h1>
      <button onClick={login}>Log In</button>
    </div>
  );
};

export default Login;