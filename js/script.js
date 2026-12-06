let gender = document.getElementById("gender")


let area = document.getElementById("area")
let salary = document.getElementById("salary")

let infoBtn = document.getElementById("infoBtn")

let result = document.getElementById("result")

infoBtn.addEventListener('click',()=> {

   if( gender.value == "male"){
     document.body.style.color ="deeppink"


      if(area.value == "dhaka"){
        

        if(salary.value >= 100000){
        result.innerHTML = " Congrats All Is Perfectly match...!"
        
             
        }  else{
             result.innerHTML = " Salary required to more than 100k...!"
              document.body.style.color ="red"
        }
               



      }  else{
            result.innerHTML = " Area is required to Dhaka...!"
             document.body.style.color ="red"
      }

      
          

   } else {
   
    result.innerHTML = "we are looking someone  male..!"
      document.body.style.color ="red"
   }


 


})



  
