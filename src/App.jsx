
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './login'
import RegisterPage from './register'
import Home from './home'

function App() {

  return (
    <>
   <BrowserRouter>
       <Routes>

        <Route path="/" element={<LoginPage/>} />

         <Route path="/register" element={<RegisterPage/>} />

          <Route path="/home" element={<Home/>}  />

       </Routes>
   </BrowserRouter>
    </>
  )
}

export default App
