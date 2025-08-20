import { Avatar, Box, IconButton, Stack, Typography } from '@mui/material'
import React from 'react'
import DeleteIcon from '@mui/icons-material/Delete';
import { useMutation,useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Carte({publication}) {
    const user = JSON.parse(localStorage.getItem("utilisateur"));
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn:(id)=>{
            return axios.delete(`http://localhost:3000/publication/${id}`);
        },
        onError:(error)=>{
            toast.error("une erreur est survenue");
        },
        onSuccess:()=>{
            queryClient.invalidateQueries("publication");
            toast.success("la publication est bien supprimer");
        },
    });
    const suprimerPub = (id)=>{
        mutation.mutate(id);
    }

  return (
    <Box width={"100%"} 
               bgcolor={"#ffff"}
               borderRadius={4}
               marginBottom={3}
               padding={2}>

{
    user.id === publication.idUtilisateur && 
    (
    <IconButton 
                aria-label="delete"
                onClick={()=>
                    suprimerPub(publication.id)}
     >
            <DeleteIcon/>
    </IconButton>
    )
}

            <Stack direction={"row"} alignItems={"center"} gap={4}>
              <Avatar src = {publication.photoUtilisateur}/>
              <Typography>{publication.auteur}</Typography>
              </Stack>
              <Typography>{publication.publication}</Typography>
              <img src={publication.url} 
                   style = {{
                      width: "100%",
                      borderRadius : 4,
                   }}
                   />
                   
            </Box>
  )
}
