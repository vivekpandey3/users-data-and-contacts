import React, { useEffect } from 'react'
import axios  from 'axios'
import { useState } from 'react';

function About() {
    const [allAbout,setAllAbout] =useState([]);
  
 const fetchUser = async () =>{
  try {
    const response= await axios.get("https://randomuser.me/api")
    setAllAbout(response.data.results)
  }
  catch(error){
    console.error(error)
  }
 }
//  fetchUser()
    
  
  return (
    <div>
      <h1> You know here about various details of people</h1>
      <button onClick={fetchUser} style={{ padding: "10px 20px", marginBottom: "20px", backgroundColor: "white", color: "crimson", border: "none", borderRadius: "5px", cursor: "pointer" }} > show people</button>
      {allAbout.map((user,index)=>(
        <div key={index} style={{marginBottom:"20px"}}>
          <img src={user.picture.medium} alt="" style={{borderRadius:"50%"}} />
          <p>{user.name.first} {user.name.last}</p>
          <p> Email: {user.email}</p>
          <p> Country: {user.location.country}</p>
        </div>
      ))}
    </div>

  )
}

export default About