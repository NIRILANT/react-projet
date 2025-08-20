import { Box, Stack, Typography, Link } from '@mui/material'
import React, { useEffect } from 'react'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import axios from 'axios';
import { NavLink, useNavigate } from 'react-router-dom';




export default function onnexion() {

  const navigate = useNavigate();
  useEffect (()=> {
    if (localStorage.getItem("utilisateur") > 0){
      navigate("/");
    }
  })
  
  const {handleSubmit, register, formState:{errors}} = useForm();

  const onSubmit = (data) => {

    axios.get(`http://localhost:3000/utilisateurs?mail=${data.mail}&motDePasse=${data.motDePasse}`)
        .then(res =>{
        if(res.data.length > 0){
          localStorage.setItem ("utilisateur", JSON.stringify(res.data[0]));
          navigate("/");
          toast.success("Connexion réussi");
        } else {
          toast.error("cette compte n'existe pas");
        }

        })

    };
    
     
  
  return (
  <Stack alignItems={"center"}
  justifyContent={"center"}
  width={"100%"}
  height={"100vh"}
  backgroundColor ={"#f5F5F5"}
  >
    <Box width={"400px"}
    sx={{
      backgroundColor: "#fff",
      padding: "3px",
      margin:"5px"
    }}
    >
      <Typography variant='h5'>Connexion</Typography>
      
      <form style = {{
        marginTop : 2
      }}
      onSubmit = {handleSubmit(onSubmit)}
      >

        <Stack
        direction ={"column"}
        gap = {2}>

          <TextField 
            id="filled-basic" 
            label="Vueillez saisir votre addresse mail"
            variant="outlined" 
            fullWidth
            size='small'
            type='email'

            {...register("mail", {required:"Veullez saisir votre mail", 
                                  pattern: "/^\w+([\.-]?\w+)*(\.\w{2,3})+$/"})}
          />
          <TextField
            id="filled-basic" 
            label="Vueillez saisir votre mot de passe" 
            variant="outlined" 
            fullWidth
            size='small'
            type='password'

            {...register("motDePasse", {required:"Veullez saisir votre mot de passe", 
                                        minLength:{value: 6, 
                                                    message:"Veuillez saisir votre mot de passe plus de 6 caractère"}})}

            />

        </Stack>
          <Button variant="contained"
            sx={{
              marginTop : 2
            }}
            type = 'submit'>
              Connexion
          </Button>
        <Typography paddingTop = {2}>
          Voulez-vous créer un compte?
          <NavLink to={"/inscription"}> cliquez ici </NavLink>
        </Typography>
      </form>
      
    </Box>
  </Stack>
  )
  
}
 