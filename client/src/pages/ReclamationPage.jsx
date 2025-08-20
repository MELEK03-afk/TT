import React, { useState,useEffect, use } from 'react'
import {FileText,Mail,Search,Ticket,TypeOutline,MessageSquare,CalendarCheck,Tags,Check, Eye ,OctagonAlert ,Wrench  , Phone , XCircle, Clock as ClockIcon} from 'lucide-react'
import axios from 'axios';
import { color, motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { ScaleLoader } from "react-spinners"; // Import ScaleLoader

const ReclamationPage = () => {
  const[tickets,setTickets]=useState([])
  const[selectedTicket,setSelectedTicket]=useState(null)
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const [loading, setLoading] = useState(true); // State for loading
  const [status,setStatus]=useState('') 
  const getMyReclamation = async()=>{
    try {
      const res= await axios.get(`http://localhost:5000/api/Admin/Reclamation`)
      setTickets(res.data)
      console.log(res.data);
      setTimeout(() => {
        setLoading(false);
      }, 4000);
      
    } catch (error) {
      console.log(error);
      
    }
  }
  const UpdateStatus = async(id)=>{
    try {
      const res= await axios.put(`http://localhost:5000/api/Admin/UpdateStatus/${id}`,{
        status
      })
      if (res.status === 200) {
        getMyReclamation()
        toast.dismiss()
      }
    } catch (error) {
      console.log(error);
      
    }
  }
  useEffect(()=>{
    getMyReclamation()
  },[])

  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket)
  }

  const closeModal = () => {
    setSelectedTicket(null)
  }
  const checkTicket = async (id) => {
    toast((t) => (
      <div className="toast-container" style={{
        display: "flex",flexDirection: "column",
        gap: "10px",background: "linear-gradient(to bottom, #ffffff0b, #ffffff2b)",
        borderRadius: "12px",backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.2)",
        padding: "12px"
      }}> 
      <p>Êtes-vous sûr de vouloir marquer ce ticket comme Résolu ?</p>
      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button
          onClick={() => UpdateStatus(id)}
          style={{ background: "red", color: "white", padding: "5px 10px", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          Oui
        </button>
        <button
          onClick={() => toast.dismiss(t.id)}
          style={{ background: "gray", color: "white", padding: "5px 10px", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          Non
        </button>
      </div>
    </div>
    ), { duration: 5000 });
  };  
  const filteredUsers = tickets.filter((user) =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase())&&
    user.status === "En-cours"
  );
  return (
    <div className='ReclamationPage'>
        <div className='HeadTReclamationPage'>
            <div className='HeadReclamationPage-1'>
              <div style={{display:"flex",height:"100%",justifyContent:"center",alignItems:"center",gap:"9%",width:"30%"}}>
                <FileText color='#1D4ED8' strokeWidth={'1px'} size={67}/>
                <h1 style={{color:"white"}}>Reclamation</h1>
              </div>
              <div className='recherche'>
                <input style={{height:"45px"}} onChange={(e) =>setSearchTerm(e.target.value)} type="text" placeholder='Search with E-mail' />
                <Search style={{cursor:"pointer",color:"black"}}/>
              </div>
            </div>

        </div>
        {loading ? (
            <ScaleLoader style={{position:"absolute",top:"60%",marginLeft:"50%",fontSize:"xx-large"}} color="white" />
        ) :( 
          filteredUsers.map((ticket)=>(
            <motion.div 
              className="reservation-card fade-in"
              initial={{ opacity: 0, y: 20 }}
              key={ticket._id}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay:  0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            
              style={{ cursor: 'pointer' }}
            >
              <div className='ReclamationPageTicket'>
                <div className="ReclamationPageTicket-details">
                  <div className="ReclamationPageTicket-detail">
                    <Ticket className="reservation-detail-icon"/> 
                    <span>{ticket.fullName}</span>
                  </div>          
                  <div className="ReclamationPageTicket-detail">
                    <Mail className="reservation-detail-icon"/> 
                    <span>{ticket.email}</span>
                  </div>          
                  <div className="ReclamationPageTicket-detail">
                    <Phone  className="reservation-detail-icon"/> 
                    <span>{ticket.phone}</span>
                  </div>          
                  <div className="ReclamationPageTicket-detail">
                    <TypeOutline  className="reservation-detail-icon"/> 
                    <span>{ticket.type}</span>
                  </div>          
                  <div className="ReclamationPageTicket-detail">
                    <Tags  className="reservation-detail-icon"/> 
                    <span>{ticket.category}</span>
                  </div> 
                  <div className="ReclamationPageTicket-detail">
                    <MessageSquare  className="reservation-detail-icon"/> 
                    <span>
                      {ticket.description.length > 20
                        ? ticket.description.slice(0, 20) + "..."
                        : ticket.description}
                    </span>
                  </div>          
                  <div className="ReclamationPageTicket-detail">
                    <CalendarCheck  className="reservation-detail-icon"/> 
                    <span>
                      {(() => {
                        const date = new Date(ticket.createdAt);
                        const day = String(date.getDate()).padStart(2, "0");
                        const month = String(date.getMonth() + 1).padStart(2, "0");
                        const year = date.getFullYear();
                        return `${day}/${month}/${year}`;
                      })()}
                    </span> 
                </div>  
                  <div className="ReclamationPageTicket-detail">
                    <OctagonAlert style={{color:"red"}}  className="reservation-detail-icon"/> 
                    <span>
                      {ticket.priority}
                    </span>
                  </div>         
                </div>
                <button className='TicketBT' style={{right:"10px",bottom:"5px"}} onClick={()=>(setStatus('Résolue'),checkTicket(ticket._id))}><Check size={20}/></button>
                <button className='TicketBT' style={{right:"40px",bottom:"1px",border:"0"}}   onClick={() => handleTicketClick(ticket)}><Eye size={34} /></button>
                <button className='TicketBT' style={{right:"80px",bottom:"5px",border:"0"}}   onClick={() => (setStatus('En-cour-de-résolue'),UpdateStatus(ticket._id))}><Wrench  size={24} /></button>
              </div>
            </motion.div>
          ))
        )}
        {/* Modal for full description */}
        {selectedTicket && (
          <div className="modal-overlay" onClick={closeModal}>
            <motion.div 
              className="modal-content"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Ticket Details</h2>
                <XCircle 
                  className="close-icon" 
                  onClick={closeModal}
                  style={{ cursor: 'pointer' }}
                />
              </div>
              <div className="modal-body">
                <div className="ticket-info">
                  <div className="info-row">
                    <Ticket className="info-icon" />
                    <span><strong>Name:</strong> {selectedTicket.fullName}</span>
                  </div>
                  <div className="info-row">
                    <Mail className="info-icon" />
                    <span><strong>Email:</strong> {selectedTicket.email}</span>
                  </div>
                  <div className="info-row">
                    <Phone className="info-icon" />
                    <span><strong>Phone:</strong> {selectedTicket.phone}</span>
                  </div>
                  <div className="info-row">
                    <TypeOutline className="info-icon" />
                    <span><strong>Type:</strong> {selectedTicket.type}</span>
                  </div>
                  <div className="info-row">
                    <Tags className="info-icon" />
                    <span><strong>Category:</strong> {selectedTicket.category}</span>
                  </div>
                  <div className="info-row">
                    <CalendarCheck className="info-icon" />
                    <span><strong>Date:</strong> {
                      (() => {
                        const date = new Date(selectedTicket.createdAt);
                        const day = String(date.getDate()).padStart(2, "0");
                        const month = String(date.getMonth() + 1).padStart(2, "0");
                        const year = date.getFullYear();
                        return `${day}/${month}/${year}`;
                      })()
                    }</span>
                  </div>
                  <div className="info-row">
                    <OctagonAlert style={{color:"red"}} className="info-icon" />
                    <span><strong>priority:</strong> {selectedTicket.priority}</span>
                  </div>
                </div>
                <div className="description-section">
                  <div className="description-header">
                    <MessageSquare className="description-icon" />
                    <h3>Description</h3>
                  </div>
                  <div className="description-content">
                    {selectedTicket.description}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
    </div>
  )
}

export default ReclamationPage