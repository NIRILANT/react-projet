import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './component/Navbar';
import { Avatar, Box, IconButton, Stack, Typography } from '@mui/material';
import TextePublication from './component/TextePublication';
import axios from 'axios';
import { useQueryClient,useQuery } from '@tanstack/react-query';
import Carte from './component/Carte';
import DeleteIcon from '@mui/icons-material/Delete';

export default function Dashboard() {

  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("utilisateur")){
      navigate("/connexion");
    }
  });

  const QueryClient = useQueryClient();
  const {data:publication, error, isLoading} = useQuery({
    queryKey:["publication"],
    queryFn:()=>
      axios.get("http://localhost:3000/publication")
           .then((res)=>res.data),
    onerror: (error)=> console.log(error),
  })
  //console.log(query);

  if (isLoading){
    return <div>...Chargement</div>
  }
  let publicationTrier = publication.sort((a,b)=>{
      return new Date(b.datePublication) - new Date(a.datePublication)
  });

  return (
    <Box bgcolor={"#eef4ff"}>
      <Navbar/>
      <TextePublication/>
      <Box width={"60%"} margin = {"auto"} marginTop={4}>

      { 
          publication&& publicationTrier.map((publication)=>
            <Carte publication={publication}/>
            
          )
        }
      </Box>
    </Box>
  )
}

