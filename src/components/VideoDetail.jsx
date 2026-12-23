import {useState, useEffect} from 'react'
import { Link, useParams } from 'react-router-dom'
import { Box, Stack, Typography } from '@mui/material'
import ReactPlayer from 'react-player'
import { CheckCircle } from '@mui/icons-material'

import {Videos} from './'
import { fetchFromAPI } from '../utils/fetchFromAPI'

const VideoDetail = () => {
  const [videoDetail, setVideoDetail] = useState(null)
  const [videos, setVideos] = useState(null)
  const {id} = useParams()

  useEffect(()=>{
    fetchFromAPI(`videos/part=snippet,statistics&id=${id}`)
      .then((data)=> setVideoDetail(data.items[0]))

    fetchFromAPI(`search?part=snippet&relatedToVideoId=${id}&type=video`)
      .then((data)=>setVideos(data.items))
  },[id])

  if(!videoDetail?.snippet) return 'Loading....'; 

  const {snippet:{title, channelId, channelTitle}, statistics:{ viewCount, likeCount}}=videoDetail


  return (
    <Box minheight="95vh">
      <Stack direction={{xs:'column', md:'row'}}>
        <Box sx={{flex:1,}}>
          <Box sx={{width:'100%', position:'sticky', top:'86px'}}>
            <ReactPlayer url={`https://www.youtube.com/watch?v=${id}`}
            className='react-player' controls/>
            <Typography variant="h5" sx={{color:'#fff', fontWeight:'bold', p:"2"}}
            >{title}</Typography>
            <Stack direction="row" sx={{justifyContent:'space-between', color:'#fff'}} py={1} px={2}>
              <Link to={`/channel/${channelId}`}>
                <Typography variant={{sm:'subtitle', md:'h6'}} color='#fff'>{channelTitle}
                  <CheckCircle sx={{fontSize:'12px', color:'gray', ml:'5px'}}/>
                </Typography>
              </Link>
              <Stack direction="row" gap="20px" alignItems="center">
                <Typography variant='body' sx={{opacity:0.7}}>
                  {parseInt(viewCount).toLocaleString()} views
                </Typography>
                <Typography variant='body' sx={{opacity:0.7}}>
                  {parseInt(likeCount).toLocaleString()} likes
                </Typography>
              </Stack>
            </Stack>
          </Box>
        </Box>
        <Box px={2} py={{md:1, xs:5}} justifyContent="center" alignItems="center">
          <Videos videos={videos} direction="coloum"/>
        </Box>
      </Stack>
    </Box>
  )
}

export default VideoDetail