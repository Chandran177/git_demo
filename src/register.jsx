import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function RegisterPage(){


    let [save , setSave] = useState({
        name:"",
        password:""
    })


console.log(save)

  async function saveUser(){

    try{

   let res = await axios.post("https://69315d9511a8738467ce7479.mockapi.io/details/signin",save)

    if(res.status == 201){
        alert("SUCCESS")
    }else{
        alert("FAILED")
    }

    }catch{
        console.log("error")
        alert("FAILED TO SAVE")
    }
   
  }

    return(
        <>
        <Box sx={{display:"grid", alignItems:"center", justifyContent:"center"}}>
            <Paper sx={{width:"320px", display:"flex" , flexDirection:"column", gap:"30px", p:2}}>
                <Typography variant="h4">
                  REGISTER PAGE
                </Typography>
                <TextField 
                label="ENTER NAME"
                onChange={(e)=>{setSave({...save,name:e.target.value})}}
                value={save.name}
                />
                  <TextField
                  label="ENTER PASSWORD"
                  onChange={(e)=>{setSave({...save,password:e.target.value})}}
                  value={save.password}
                  />
                  <Typography> if YOU HAVE ACCOUNT? <Link to="/"> LOGIN HERE </Link></Typography>
                  <Button onClick={saveUser} variant="contained" color="warning" > REGISTER </Button>
            </Paper>
        </Box>
        </>
    )
    
  }

  
