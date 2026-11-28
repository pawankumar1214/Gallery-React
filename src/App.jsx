import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const [userData, setUserData] = useState([])

  const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list?page=9&limit=40")

    setUserData(response.data)
  }

  let printUserData = "No user Available"

  if (printUserData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div>
        <div className='h-40 w-44 bg-white'>
          <img className='h-full w-full object-cover' src={elem.download_url} alt="Image" />
        </div>
        <h2 className='bg-white text-black font-semibold'>{elem.author}</h2>
      </div>
    })
  }

  return (
    <div className="bg-gray-500 overflow-auto h-screen p-4 text-white">
      <button
        onClick={getData}
        className="bg-black px-2 py-1 m-5 rounded-2xl hover:bg-red-500 active:scale-95">
        Get Data
      </button>

      <div className='flex flex-wrap gap-5'>
        {printUserData}
      </div>
    </div>
  )
}

export default App




