import { Alert, Box, Button, Paper, Snackbar, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage(){



    let [getData, setGetData] = useState([])
    let [name, setName] =useState("")
    let [pass, setPass] =useState("")
    let [alt, setAlt] = useState({msg:"", color:""})
    const [open, setOpen] = useState(false);


  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

    let nav = useNavigate()

    async function getTotalUser() {
        let res = await axios.get("https://69315d9511a8738467ce7479.mockapi.io/details/signin")
        let totalUser = await res.data
        setGetData(totalUser)
    }

    useEffect(()=>{
     getTotalUser()
    },[])



    function signin(){
        let user = getData.find((obj)=>
            obj.name == name   &&  obj.password == pass
        )
        if(user){
        
           setOpen(true)
           setAlt({msg:"USER FOUND", color:"success"})
           nav("/home")
        }else{
           setOpen(true)
           setAlt({msg:"FAILED TO SAVE USER", color:"warning"})
        }
    }



    return(
        <>
        <Box sx={{display:"grid", height:"100vh", alignItems:"center", justifyContent:"center"}}>
            <Paper sx={{width:"320px", display:"flex" , flexDirection:"column", gap:"30px", p:3}}>
                <Typography variant="h4">
                    LOGIN PAGE
                </Typography>
                <TextField
                label="ENTER NAME"
                onChange={(e)=>setName(e.target.value)}
                value={name}
                />
                  <TextField
                  label="ENTER PASSWORD"
                  onChange={(e)=>setPass(e.target.value)}
                  value={pass}
                  />
                  <Typography> if YOU DONT HAVE ACCOUNT? <Link to="/register"> REGIGTER HERE </Link></Typography>
                  <Button onClick={signin} variant="contained" > LOGIN </Button>
            </Paper>

      <Snackbar
      anchorOrigin={{ vertical:"top", horizontal: "center" }}
       open={open} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity={alt.color}
          variant="filled"
          sx={{ width: '100%' }}
        >
        {alt.msg}
        </Alert>
      </Snackbar>
        </Box>
        </>
    )
}