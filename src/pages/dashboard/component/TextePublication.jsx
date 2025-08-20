import { Box, Button, Stack, TextField } from '@mui/material'
import { useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast';

export default function TextePublication() {
const user = JSON.parse(localStorage.getItem("utilisateur")); 
const {handleSubmit, register,reset, formState : {errors}} = useForm();
const useQuery = useQueryClient();

const onSubmit = (data) => {
    const publication = {
        ...data,
        idUtilisateur : user.id,
        datePublication:new Date(),
        likePublication : 0,
        auteur : user.nomUtilisateur,
    }

    axios.post("http://localhost:3000/publication", publication).then ((res) => {
        console.log(data);
        reset();
        toast.success("publication ajoutée")
        useQuery.invalidateQueries();
    })
    .catch((er)=>{
        console.log(er);
        toast.error("une erreur survenue");
    })
   
};

  return (
    <Stack gap={2} width={"60%"} margin={'auto'}>
        <h1>ajouter une publication</h1>
        <form style={{
            marginTop:4
            }}
             onSubmit = {handleSubmit(onSubmit)}
        >
            <Stack gap={2}>
                <TextField
                    id = "filled-basic"
                    label = "Parlez-nous de votre journée"
                    variant='outlined'
                    fullWidth
                    size='small'
                    type='text'
                    multiline
                    rows={4}
                    {...register("publication", {required:"Veullez saisir votre mot de passe", 
                        minLength:{value: 10,
                                    message:"Veuillez saisir votre publication"}})}

                    />
                    <TextField
                        id = "filled-basic"
                        label = "ajouter url de votre image"
                        variant='outlined'
                        fullWidth
                        size='small'
                        type='text'
                        multiline
                                {...register("url", {required:"Veullez saisir votre mot de passe", 
                                            minLength:{ 
                                                message:"Veuillez saisir votre mot de passe plus de 6 caractère"
                                            }
                                        }
                                    )
                                }

                    />
                    <Button 
                    variant="contained"
                    type="submit"
                    >

                        PUBLIER

                    </Button>
            </Stack>
        </form>
    </Stack>
        
  )
}
