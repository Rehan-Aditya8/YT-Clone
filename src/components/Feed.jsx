import { useState, useEffect} from 'react'
import { Box, Stack, Typography} from '@mui/material'

import { fetchFromAPI } from '../utils/fetchFromAPI'
import {Sidebar, Videos} from './index'

const Feed = () => {

  const [selectedCategory, setSelectedCategory] = useState('New')
  const [videos, setVideos] = useState([])

  useEffect(()=>{
    fetchFromAPI(`search?part=snippet&q=${selectedCategory}`)
      .then((data)=>setVideos(data.items))
  },[selectedCategory])


  return (
    <Stack sx={{ flexDirection:{ xs:"column", md:"row"}}}>
      <Box 
        sx={{ 
          justifyContent:"space-between",
          height:{xs:'auto', md:'96vh'}, 
          borderRight:'1px solid #3d3d3d', 
          px:{ xs:0, md:2},
          display: "flex",
          flexDirection: "column",
        }}>
        <Sidebar 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <Typography className='copyright'
          variant='body2'
          sx={{ mt: 'auto', mb:2, color:'#fff'}}>
          Copyright 2026 RA
        </Typography>
      </Box>

      <Box sx={{overflowY:'auto', height:'95vh', flex:2, p:2}} >
        <Typography variant='h4' fontWeight="bold" mb={2} sx={{color:"white"}}>
          {selectedCategory} <span style={{color:"#F31503"}}>videos</span>
        </Typography>

        <Videos videos={videos}/>
      </Box>
    </Stack>
  )
}

export default Feed