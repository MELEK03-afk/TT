import React, { useState, useEffect } from "react";
import { Search, SquareArrowRight,Check } from 'lucide-react';
import { Trash,UserRound ,Pen ,X  } from 'lucide-react';
import axios from 'axios'
import toast, { Toaster } from "react-hot-toast";
import { ScaleLoader } from "react-spinners"; // Import ScaleLoader

const UserBord = () => {
  const [role, setRole] = useState(''); 
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const user = JSON.parse(localStorage.getItem('user'));
  const [editMode, setEditMode] = useState(null);
  const [Users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); // State for loading
  const [updatedName, setUpdatedName] = useState(''); // Added missing state


    const getUser = async () => {  
    try {
      // TODO: Replace hardcoded API URL with environment variable for production
      const res = await axios.get("http://localhost:5000/api/Admin/getUser  ",{
        headers: {
          'Authorization': `Bearer ${user.token}`
          }
      });
      setUsers(res.data);      
      setTimeout(() => {
        setLoading(false);
      }, 4000);
    } catch (error) {
      console.log(error);
      if (error.response?.status !== 200) {
        toast.error(error.response?.data?.message)
      }
    }
  };

  // Function to update a user
  const updateUser = async(id) => {
    try {
        if (role == '') {
          return toast.error('select new role or close')
        }
      // TODO: Replace hardcoded API URL with environment variable for production
      const res = await axios.put(`http://localhost:5000/api/Admin/Update-User/${id}` ,{
        role
      },{
        headers: {
          'Authorization': `Bearer ${user.token}`
          }
      });
      if(res.status === 200) {
        toast.success('User Updated');
        setEditMode(null)
        setRole('')
        getUser();
      }
    } catch (error) {
      console.error(error);
      if (error.response?.status !== 200) {
        toast.error(error.response?.data?.message || 'Server error occurred');
      }
    }
  };

  // Function to delete a user
  const deleteUser = async (id) => {
    toast((t) => (
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", backgroundColor: "white" }}>
        <p>Are you sure you want to delete this user?</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          <button
            onClick={() => confirmDelete(id, t.id)}
            style={{ background: "red", color: "white", padding: "5px 10px", border: "none", borderRadius: "5px", cursor: "pointer" }}
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            style={{ background: "gray", color: "white", padding: "5px 10px", border: "none", borderRadius: "5px", cursor: "pointer" }}
          >
            No
          </button>
        </div>
      </div>
    ), { duration: 5000 });
  };

  const confirmDelete = async (id, toastId) => {
    try {
      // TODO: Replace hardcoded API URL with environment variable for production
      const res = await axios.delete(`http://localhost:5000/api/Admin/DeleteUser/${id}`,{
        headers: {
          'Authorization': `Bearer ${user.token}`
          }
      });
      if (res.status === 200) {
        toast.dismiss(toastId);
        toast.success("User deleted successfully!");
        getUser();
      }
    } catch (error) {
      console.error(error);
      if (error.response?.status !== 200) {
        toast.error(error.response?.data?.message || 'Server error occurred');
      }
    }
  };
  const displayForm = (user) => {
    if (editMode === user._id) {
      return (
        <tr key={user._id}>
        <td>{user.fullName}</td>
        <td>{user.email}</td>
        <td>
          <select 
            className="roleselecte" 
            value={role || user.role} // Pre-select current role
            onChange={(e) => setRole( e.target.value)}
          >
            <option value="">Role</option>
            <option value="Admin">Admin</option>
            <option value="Technician">Technician</option>
          </select>
        </td>
        
        <td>{user.phone}</td>
        <td style={{ display: "flex", justifyContent: "space-evenly", fontSize: "large" }}>
          <Check onClick={() => updateUser(user._id)} style={{ color: "green", cursor: "pointer" }} size={22} />
          <X  onClick={() => setEditMode(null)} size={22} style={{ cursor: "pointer", color: "red" }} />
        </td>
      </tr>
      
      );
    } else {
      return (
        <tr key={user._id}>
        <td>{user.fullName}</td>
          <td>{user.email}</td>
          <td>{user.role}</td>
          <td>{user.phone}</td>
          <td style={{ display: "flex", justifyContent: "space-evenly", fontSize: "large" }}>
            <Trash size={20} onClick={() => deleteUser(user._id)} style={{ cursor: "pointer" }} />
            <Pen size={20} onClick={() => { setEditMode(user._id); setRole(user.role); }} style={{ cursor: "pointer" }} />
          </td>
        </tr>
      );
    }
  };
  const filteredUsers = Users.filter((user) =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  useEffect(() => {
    getUser();
  }, []);
  return (
    <div className='UserMangment'>
      <Toaster/>
      <div className="HeaderMangment">
          <div style={{display:"flex",height:"100%",justifyContent:"center",alignItems:"center",gap:"9%",width:"30%"}}>
            <UserRound  color='#1D4ED8' strokeWidth={'1px'} size={57}/>
            <h1 style={{color:"white"}}>Utilisateurs</h1>
          </div>
          <div className='recherche'>
            <input onChange={(e) =>setSearchTerm(e.target.value)} type="text" placeholder='recherche par e-mail' />
            <Search style={{cursor:"pointer",color:"black"}}/>
          </div>
      </div>
      {loading ? (
          <ScaleLoader style={{position:"absolute",top:"260%",marginLeft:"50%",fontSize:"xx-large"}} color="white" />
      ) :( 
        <div className='div-tab'>
          <table border={0}>
            <thead>
              <tr>
                <th>nom</th>
                <th>Email</th>
                <th>Role</th>
                <th>téléphone</th>
                <th>Actes</th>
              </tr>
            </thead>
            <tbody>
                {filteredUsers.map((user) => displayForm(user))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default UserBord