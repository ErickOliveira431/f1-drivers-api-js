fetch("https://api.openf1.org/v1/drivers?session_key=9158")
  .then((res) => res.json())
  .then((data) =>{ 
    console.log(data)
  })
  .catch((error) =>{
    console.err("error", error)
  });