import React from 'react'
import LoginImg from '../assets/LoginBackground.jpg'

const Login = () => {
  return (
    <div 
      className="Login"
      style={{
        display: 'flex',
        margin: '0%',
        height: '100vh',
        width: '100%',
        padding:'0%'
      }}
    > 
    <div className='text'
    style={{

    }}>
        <h1></h1>
    </div>
      <div 
        className="image"
        style={{
          backgroundImage: `url(${LoginImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          flex: 1,
          marginLeft:'500px',
          borderRadius:'12px',
          height:'550px',
          paddingTop:'25px'
        

        }}
      >
      </div>
    </div>
  )
}

export default Login
