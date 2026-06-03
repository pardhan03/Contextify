import React, { useContext } from 'react'
import HomeContext from '../context/home/HomeContext.jsx'

const Home = () => {
  const { data, setData} = useContext(HomeContext);
  console.log(data, ':::::::::::::::')
  return (
    <div>{data?.title}</div>
  )
}

export default Home