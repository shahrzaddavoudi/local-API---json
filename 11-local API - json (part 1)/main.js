
// import data from "./db.json" assert { type: 'json'};
// console.log(data);



// console.log(data);


// async function loadData() {
//   try {
//     const res = await fetch("./db.json");
//     const data = await res.json();
//     console.log("Data loaded:", data);
//   } catch (err) {
//     console.error("Error loading JSON:", err);
//   }
// }

// loadData();


const datacontent = document.querySelector(".content-container")



async  function getDate(){
    const response = await fetch("./db.json")
    const data= await  response.json();
    console.log(data);

    showData(data)
    
}


getDate();


const showData =(data)=>{
   data.forEach((item) => {

    const {url,description,name} =item
      const contentItem = `
        <section  class="content-item">
         <div class="image-box">

         <img src=${url}  alt ="img"  class="images" >
          <div class="description-box">
         <p class="description-text">${description}discription</p>
   </div>

   <h3 class="name">${name}</h3>
         
         </div>
     
                
            
         </div>

        
        
        </section>
      `;

     datacontent.innerHTML+=contentItem
        

        
    });
}


















