let  containerCentral = document.getElementById("Container-central")
let imgCentral = document.getElementById("img-central")
let nomePilotoCentral = document.getElementById("Nm-piloto-central")
let equipeCentral = document.getElementById("Equipe-central")
let numeroCentral = document.getElementById("numero-central")
let paisCentral = document.getElementById("pais-central")
let voltaCentral = document.getElementById("btn-voltar")
let proximoCentral = document.getElementById("btn-frente")

fetch("https://api.openf1.org/v1/drivers?session_key=9158")
  .then((res) => res.json())
  .then((data) =>{ 
    console.log(data )
    
    data [0]
    imgCentral.src = data[0].headshot_url
    nomePilotoCentral.textContent = data[0].full_name; 
    equipeCentral.textContent = data[0].team_name;
    numeroCentral.textContent = data[0].driver_number
    paisCentral.textContent = data [0].country_code
  })
  .catch((error) =>{
    console.error("error", error)
  });