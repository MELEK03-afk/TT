import React, { useState, useEffect } from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import axios from 'axios'
import { CircleX,Menu,House  } from 'lucide-react';
import toast,{Toaster}  from 'react-hot-toast'
import tt from '../images/tt.png'
const SeConnect = () => {
    const [from, setForm] = useState(true)
    const [email,setEmail] = useState('')
    const [emailerror,setEmailError] = useState('')
    const [fullName,setfullName] = useState('')
    const [fullNamerror,setfullNameError] = useState('')
    const [phone,setphone] = useState('')
    const [phoneError,setphoneError] = useState('')
    const [password,setPassword] = useState('')
    const [passwordError,setPasswordError] = useState('')
    const [Cpassword,setCPassword] = useState('')
    const [CpasswordError,setCPasswordError] = useState('')
    const navigate=useNavigate()
    function isNumber(phone) {
        var pattern = /^\d+\.?\d*$/;
        return pattern.test(phone);  // returns a boolean
    }
    const SignUP = async () => {
        var checkPhone = isNumber(phone)
        
        if (!email || !fullName || !phone || !password) {
             toast.error("All fields are require")
            
        }
        if (!fullName) {
            setfullNameError(<>Invalid fullName </>)
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
           setEmailError(<>Invalid Email </>)
        }
        if (!checkPhone || !phone) {
            setphoneError(<>Invalid Phone Number </>)
        }
        if (password.length < 6) {
            setPasswordError(<>Invalid password </>)
          return
        }
        if (Cpassword !== password) {
            setCPasswordError(<>Password not match</>)
            return
        }     
        try {
            const res= await axios.post('http://localhost:5000/api/Inscription', {
                email,
                phone,
                password,
                fullName
            })
            console.log(res)
            
            if (res.status === 201) {
                console.log(res.data);
                
                toast.success('Welcome Account created')
                localStorage.setItem('user', JSON.stringify(res.data))
                setTimeout(() => {
                    navigate("/", { replace: true });
                    // Force a refresh to update the HeaderBar
                    window.location.reload();
                }, 1000);
                setEmail('')
                setPassword('')
                setphone('')
                // Clear errors after successful signup
                setEmailError('')
                setphoneError('')
                setPasswordError('')
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Server error occurred');
        }
    }
    const SignIn = async()=>{
        if (!email  || !password) {
            toast.error("All fields are require")            
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError(<>Invalid Email </>)   
        }
        if (password.length < 6) {
            setPasswordError(<>Invalid password </>)
            return
        }
        try {
            const res= await axios.post('http://localhost:5000/api/Connexion', {
                email,
                password
            })           
            if (res.status === 200) {
                toast.success('Welcome Back')
                localStorage.setItem('user', JSON.stringify(res.data))
                setTimeout(() => {
                    navigate("/", { replace: true });
                    // Force a refresh to update the HeaderBar
                    window.location.reload();
                }, 1000);
                setEmail('')
                setPassword('')
                setEmailError('')
                setPasswordError('')
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Server error occurred');
        }

    }
    const DisplayForm = () => {
        if (from === false) {
            return (
                <>
                    <h1 style={{ marginTop: "4%" }}>Welcome</h1>
                    <h4>Create your Account</h4>
                    <p>fullName</p>
                    <input 
                        placeholder="fullName" 
                        onChange={(e) => setfullName(e.target.value)} 
                        type="text" 
                        value={fullName}
                    />
                    {fullNamerror && <p id='errorP' style={{color: 'red',marginLeft:"10%", fontSize: '12px'}}>{fullNamerror}</p>}
                    <p>E-mail</p>
                    <input 
                        placeholder="you@gmail.com" 
                        onChange={(e) => setEmail(e.target.value)} 
                        type="text" 
                        value={email}
                    />
                    {emailerror && <p id='errorP' style={{color: 'red',marginLeft:"10%", fontSize: '12px'}}>{emailerror}</p>}
                    <p>Phone Number</p>
                    <input 
                        placeholder="+216" 
                        type="text" 
                        onChange={(e) => setphone(e.target.value)}
                        value={phone}
                    />
                    {phoneError && <p id='errorP' style={{color: 'red',marginLeft:"10%", fontSize: '12px'}}>{phoneError}</p>}
                    <p>Password</p>
                    <input 
                        placeholder="• • • • • • • •" 
                        type="password" 
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                    />
                    {passwordError && <p id='errorP' style={{color: 'red',marginLeft:"10%", fontSize: '12px'}}>{passwordError}</p>}
                    <p>Conferamtion Password</p>
                    <input 
                        placeholder="• • • • • • • •" 
                        type="password" 
                        onChange={(e) => setCPassword(e.target.value)}
                        value={Cpassword}
                    />
                    {CpasswordError && <p id='errorP' style={{color: 'red',marginLeft:"10%", fontSize: '12px'}}>{passwordError}</p>}
                    <button className='seconnectBt' onClick={SignUP}>Inscription</button>
                    <h5 style={{ color: "rgba(255, 255, 255, 1)" }}>
                        {from ? "You don't have Account?" : "Already have Account?"} 
                        <span style={{ cursor: "pointer", color: "white", textDecoration: "underline", fontWeight: "600" }} onClick={() => (setForm(!from),setEmail(''),setPassword(''),setphone(''))}>
                            {from ? 'Inscription' : 'Connexion'}
                        </span>
                    </h5>
                </>
            )
        } else {
            return (
                <>
                    <h1 style={{ marginTop: "4%" }}>Welcome Back</h1>
                    <h4>Connexion to continue to your account</h4>
                    <p>E-mail</p>
                    <input placeholder="you@gmail.com"  onChange={(e) => setEmail(e.target.value)} type="text" name="" id="" />
                    <p>Password</p>
                    <input placeholder="• • • • • • • •" onChange={(e) => setPassword(e.target.value)} type="password" name="" id="" />
                    <button className='seconnectBt' onClick={SignIn}>Connexion</button>
                    <h5 style={{ color: "rgba(255, 255, 255, 1)" }}>
                        {from ? "You don't have Account?" : "Already have Account?"}    
                        <span style={{ cursor: "pointer", color: "white", textDecoration: "underline", fontWeight: "600" }} onClick={() => (setForm(!from),setEmail(''),setPassword(''),setphone(''))}>
                            {from ? 'Inscription' : 'Connexion'}
                        </span>
                    </h5>
                </>
            )
        }
    }

    return (
        <div className='SeConnect'>
            <div className="SeConnect-1">
              <img src={tt} alt="" />
            </div>
            <div className="SeConnect-2">
                <House onClick={()=>navigate("/")} size={23}  strokeWidth={3} style={{position:"absolute",cursor:'pointer',top:"10px",right:"10px"}}/>
                <div key={from ? "sign-in" : "sign-up"} className="fade-in">
                    <Toaster/>
                    {DisplayForm()}
                </div>
            </div>
        </div>
    )
}

export default SeConnect