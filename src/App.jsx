import axios from 'axios'
import { useEffect, useState } from 'react'

function App() {
  const [userData, setData] = useState([])
  const[index, setIndex]= useState(1);
  const[limit, setLimit]= useState(5)

  const handleImage = async () => {
    try {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=${limit}`)
      setData(response.data);
      console.log(response.data)
    } catch (error) {
      console.error("Invalid error ", error)
    }
  }
  let showData = <h1 className=" absolute top-1/2 left-1/2 translate-x--1/2">Loading...</h1>
  if (userData.length > 0) {
    showData = userData.map(function (element, idx) {
      return <div>
        <a href={element.url} target='_blank'>
          <div className="h-40 w-44 overflow-hidden rounded-xl">
          <img className='h-full w-full object-cover' src={element.download_url} alt="" />
        </div>
        <div>
          <p>{element.author}</p>
        </div>
        </a>
      </div>

    })
  }
  useEffect(()=>{
    handleImage()
  },[index, limit])

  return (
    <>
      <div className="bg-base-200 min-h-screen overflow-auto">
        <input className="flex ml-auto text-center p-4 bg-white rounded-xl text-"
           type="text"
           placeholder='10'
           value={limit}
           onChange={(e)=>setLimit(Number(e.target.value))}
            />
        {/* <button className='btn btn-secondary m-4'
          onClick={handleImage} >Click me!</button> */}
        <div className="flex flex-wrap gap-4">
          {showData}
        </div>
        <div className="flex justify-center items-center p-4 m-3 gap-5">
          <button className="btn" onClick={()=>{if(index>1){setIndex(index-1) 
            setData([])
          }} }><h3>prev</h3></button>
          <h2>Page {index}</h2>
          <button className='btn bg-yellow-200' onClick={()=>{setIndex(index+1)
            setData([])
          }}><h3>next</h3></button>
        </div>
      </div>

    </>
  )
}

export default App
