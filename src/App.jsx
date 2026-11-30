import axios from 'axios'
import { useEffect, useState } from 'react'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=32`)
    setUserData(response.data)
  }

  useEffect(function () {
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-200 text-lg absolute font-semibold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3> 

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div className='overflow-hidden rounded-xl'>
        <a href={elem.url} target='_blank'>
          <div className='h-40 w-44 bg-white'>
            <img className='h-full w-full object-cover' src={elem.download_url} alt="Image" />
          </div>
          <h2 className='bg-white text-black font-semibold text-lg'>{elem.author}</h2>
        </a>
      </div>
    })
  }

  return (
    <div className="bg-gray-500 overflow-auto h-screen p-4 text-white">
      <div className='h-[90%] flex flex-wrap gap-5 p-2'>
        {printUserData}
      </div>

      <div className='flex justify-center gap-5 items-center'>
        <button
        style={{opacity: index == 1?0.5:1}}
          className='bg-black text-sm cursor-pointer active:scale-95 rounded-xl px-4 py-2 font-semibold hover:bg-red-500'
          onClick={()=>{
            if(index>1){
              setIndex(index-1)
              setUserData([])
            }
          }}
        >
          Prev
        </button>
        <h4>Page{index}</h4>
        <button
          className='bg-black text-sm cursor-pointer active:scale-95 rounded-xl px-4 py-2 font-semibold hover:bg-red-500'
          onClick={()=>{
            setIndex(index+1)
            setUserData([])
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App




