
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to login page
     navigate('/login');
  }, []);

  return (
    <div>
      <p>hello world</p>
      <h2>Redirecting to Login...</h2>
    </div>
  );
};

export default Home;
