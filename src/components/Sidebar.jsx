import { Stack } from '@mui/material'

import { categories } from '../utils/Constants'

const Sidebar = ({selectedCategory, setSelectedCategory}) => (
    <Stack
        direction="row"
        sx={{
            overflowY:"auto",
            height:{xs:"auto", md:"95%"},
            minWidth: { md: "150px" },
            flexDirection:{ md:'column'}
        }}
    >
        {categories.map((category) => (
            <button
                key={category.name}
                className='category-btn'
                onClick={()=>setSelectedCategory(category.name)}
                style={{
                    background: category.name === selectedCategory && "#FC1503",
                    color:"white"
                }}
            >
                <span style={{ color: category.name === selectedCategory ? "white" : "red", marginRight:"13px"}}
                >{category.icon}</span>
                <span style={{ opacity: category.name === selectedCategory ? "1" : "0.6"}} 
                >{category.name}</span>
            </button>
        ))}
    </Stack>
)

export default Sidebar