import { useState } from "react"


function App() {

  const [data, setData] = useState({
    name: 'Ivaan',
    address: {
      city: 'Nagpur',
      country: 'India'
    }
  })

  const handleName = (val) => {
    data.name = val
    // console.log(data)
    setData({ ...data })
  }

  const handleCity = (city) => {
    data.address.city = city
    setData({ ...data,address:{...data.address,city} })
  }
  // const handleCountry = (con) => {
  //   data.address.country = con
  //   setData({ ...data })
  // }
  return (
    <>
      <h2>Updating Object in State</h2>

      <input type="text" placeholder="Update name" onChange={(e) => handleName(e.target.value)} />
      <br /><br />
      <input type="text" placeholder="Update city" onChange={(e) => handleCity(e.target.value)} />
      <br /><br />
      {/* <input type="text" placeholder="Update country" onChange={(e) => handleCountry(e.target.value)} /><br /><br /> */}
      <h3>Name: {data.name}</h3>
      <h3>City: {data.address.city}</h3>
      <h3>Country : {data.address.country}</h3>
    </>
  )
}

export default App
