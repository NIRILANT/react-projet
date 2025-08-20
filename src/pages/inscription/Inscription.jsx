import { Box, Stack, Typography } from '@mui/material'
import React from 'react'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';




export default function Inscription() {
  const navigate = useNavigate();
  const {handleSubmit, register, formState:{errors}} = useForm();

  const onSubmit = (data) => {
    if (data.motDePasse !== data.motDePasseConfirmation){
      toast.error("Les mots de passe ne conrespond pas")
      } else {
        axios.get(`http://localhost:3000/utilisateurs?mail=${data.mail}`)
          .then((res) => {
            if (res.data.length > 0){
              toast.error("ce mail est déja existé");
            } else {
              axios.post("http://localhost:3000/utilisateurs", data)
              .then((res)=> {
                toast.success("inscription reussi");
                navigate("/connexion");
              })
              .catch((err)=>{
                toast.error("une erreur est survenue");
              });
            }
          })
      }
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
      <Typography variant='h5'>Inscription</Typography>
      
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
            label="Vueillez saisir votre nom"
            variant="outlined" 
            fullWidth
            size='small'

            {...register("nomUtilisateur", {required:"Veullez saisir un nom", 
                                            minLength:{value: 5, 
                                                        message:"Veuillez saisir un nom de plus de 2 caractères"}})}
            />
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

            <TextField 
            id="filled-basic" 
            label="Vueillez confirmer votre mot de passe"
            variant="outlined" 
            fullWidth
            size='small'
            type='password'
            
            {...register("motDePasseConfirmation", {required:"Veullez saisir votre mot de passe", 
                                                    minLength:{value: 6, 
                                                              message:"Veuillez saisir votre mot de passe plus de 6 caractère"}})}
            
            />

        </Stack>
        <Button variant="contained"
        sx={{
          marginTop : 2
        }}
        type = 'submit'>Inscription</Button>
      </form>
    </Box>
  </Stack>
  )
  
}
 