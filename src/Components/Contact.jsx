import React from 'react'
import axios from 'axios'
import { useState } from 'react'

function Contact() {
  const [contacts, setContacts] =useState([])
  const fetchContacts =async() =>{
    try{

      const respons= await axios.get("https://jsonplaceholder.typicode.com/users")
      setContacts(respons.data)
    }
    catch(error){
      console.error(error)
    }
  }
  return (
       <div style={{ color: "white", padding: "20px" }}>
     <h1>Know about Contacts of various peoples</h1>
      <button onClick={fetchContacts}
       style={{
          padding: "10px 20px",
          marginBottom: "20px",
          backgroundColor: "white",
          color: "crimson",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >Contacts details</button>
 { contacts.map((person,index)=>(
  <div key={index} style={{marginBottom:"20px"}}>
    <p>Name: {person.name}</p>
    <p>Contact: {person.phone}</p>
  </div>
 ))}
    </div>
  )
}

export default Contact