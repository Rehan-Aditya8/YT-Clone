import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Paper, IconButton } from '@mui/material';
import Search from '@mui/icons-material/Search';


const SearchBar = () => {

  const [searchTerm, setSearchTerm] = useState([])
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();

    if(searchTerm){
      navigate(`/search/${searchTerm}`)
    }

    setSearchTerm('')
  }

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{
        px: 2,
        display: "flex",
        alignItems: "center",
        width: "100%",
        maxWidth: 400,
        borderRadius: 20,
        border: "1px solid #e3e3e3",
        boxShadow: "none",
        mr: { sm: 5 },
      }}
    >
      <input 
        className='search-bar' 
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <IconButton
        type="submit"
        sx={{color:"red", p:"10px"}}
      >
        <Search />
      </IconButton>
    </Paper>
  )
}

export default SearchBar

