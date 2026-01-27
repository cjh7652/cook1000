import { useState, createContext, useEffect } from 'react'
import {Routes, Route} from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Recommend from './pages/Recommend'
import Classification from './pages/Classification'
import Ranking from './pages/Ranking'
import Magazine from './pages/Magazine'
import RecommendD from './pages/RecommendD'
import ClassificationD from './pages/ClassificationD'
import Nav from './components/Nav'
import Footer from './components/Footer'
import axios from 'axios'
import './App.css'

const DataContext=createContext();

function App() {
  const API_KEY=import.meta.env.VITE_API_KEY;
  const [isloading, setIsLoading] = useState(true);
  const [data, setData]=useState([])
  const [search, setSearch]=useState("")


  const getDB=async () => {
    try{
      const {data} = await axios.get(`https://openapi.foodsafetykorea.go.kr/api/${API_KEY}/COOKRCP01/json/1/1000`);
      setData(data.COOKRCP01.row)
      console.log(data);
    }catch(error){
      console.error('데이터 실패',error)
    }
  }

  useEffect(()=>{
    getDB();
    setIsLoading(false)
  }, [])

  return (
    <div>
        <DataContext.Provider value={{data, isloading, setSearch, search}}>
          <Header />
          <Nav />
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/recommend" element={<Recommend />} />
              <Route path="/recommend/:id" element={<RecommendD />} />
              <Route path="/classification" element={<Classification />} />
              <Route path="/classification/:id" element={<ClassificationD />} />
              <Route path="/ranking" element={<Ranking />} />
              <Route path="/magazine" element={<Magazine />} />
          </Routes>
          <Footer />
        </DataContext.Provider>
    </div>
  )
}

export default App
export {DataContext}
