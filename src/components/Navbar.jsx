import { Stack } from '@mui/material'
import { Link } from 'react-router-dom'

import { logo } from '../utils/Constants'
import SearchBar from './SearchBar'

const Navbar = () => (
  <Stack 
    direction="row"  
    p={2} 
    sx={{ alignItems:'center', position:'sticky', background:'#000', top:8, justifyContent:'space-between', marginBottom: "12px", marginLeft:"10px"}}>

      <Link to="/" style={{display:'flex', alignItems:'center'}}>
        <img src={logo} alt="logo" height={48}/>
      </Link>
      <SearchBar />
  </Stack>
)

export default Navbar