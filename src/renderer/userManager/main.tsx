import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import UserManager from './UserManager'
// import App from './App.tsx'



/// @ts-ignore
window.kotoba.getConfigData().then((data:I_Config)=>{
  
  // window.kotoba.configData = data
  
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <UserManager></UserManager>
    </StrictMode>,
  )
})