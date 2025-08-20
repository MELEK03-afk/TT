import React, { useState,useEffect, use } from 'react'
import {FileText,Plus,Ticket,TypeOutline,MessageSquare,CalendarCheck,Tags , CheckCircle, Wrench, Clock as ClockIcon} from 'lucide-react'
import { motion } from "framer-motion";
import NewComplaintForm from './NewComplaintForm';
import axios from 'axios';
const TicketsPage = () => {
  const [showComplaintForm, setShowComplaintForm] = useState(false);
  const user =JSON.parse(localStorage.getItem('user'))
  const[tickets,setTickets]=useState([])
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Résolue':
        return (<CheckCircle  size={22} color="#19c84bff" />);
      case 'En-cours':
        return <ClockIcon size={22} color="orange" />;
      case 'En-cour-de-résolue':
        return <Wrench size={22} color="red" />;
      default:
        return <ClockIcon size={22} color="gray" />;
    }
  };

  const getMyReclamation = async()=>{
    try {
      const res= await axios.get(`http://localhost:5000/api/getMyReclamation/${user.id}`)
      setTickets(res.data)
      console.log(res.data);
      
    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(()=>{
    getMyReclamation()
  },[])

  const getStatusClass = (status) => {
    switch (status) {
      case 'Résolue':
        return 'status-accepted';
      case 'En-cours':
        return 'status-pending';
      case 'En-cour-de-résolue':
        return 'status-canceled';
      default:
        return 'status-pending';
    }
  };
  return (
    <div className='TicketsPage'>

        <div className='HeadTicketsPage'>
            <div className='HeadTicketsPage-1'>
              <FileText color='#1D4ED8' strokeWidth={'1px'} size={67}/>
              <h1>Mes Tickets</h1>
            </div>
            <button 
              className='AddTicketbt'
              onClick={() => setShowComplaintForm(true)}
            >
              <Plus/> Nouveau Ticket
            </button>
        </div>
        {tickets.map((ticket)=>(
          <motion.div 
            className="reservation-card fade-in"
            initial={{ opacity: 0, y: 20 }}
            key={ticket._id}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay:  0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className='Ticket'>
              <div className={`Ticket-status ${getStatusClass(ticket.status)}`}>
              {getStatusIcon(ticket.status)}  {ticket.status}
              </div>
              <div className="Ticket-details">
                <div className="Ticket-detail">
                  <Ticket className="reservation-detail-icon"/> 
                  <span>{ticket.fullName}</span>
                </div>          
                <div className="Ticket-detail">
                  <TypeOutline  className="reservation-detail-icon"/> 
                  <span>{ticket.type}</span>
                </div>          
                <div className="Ticket-detail">
                  <Tags  className="reservation-detail-icon"/> 
                  <span>{ticket.category}</span>
                </div> 
                <div className="Ticket-detail">
                  <MessageSquare  className="reservation-detail-icon"/> 
                  <span>
                    {ticket.description.length > 20
                      ? ticket.description.slice(0, 20) + "..."
                      : ticket.description}
                  </span>
                </div>          
                <div className="Ticket-detail">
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
              </div>
            </div>
          </motion.div>
        ))}

        {/* New Complaint Form Modal */}
        {showComplaintForm && (
          <NewComplaintForm
            onClose={() => setShowComplaintForm(false)}
            onSubmit={(formData) => {
              console.log('New complaint submitted:', formData);
              // Here you would typically send the data to your API
              setShowComplaintForm(false);
            }}
          />
        )}
    </div>
  )
}

export default TicketsPage