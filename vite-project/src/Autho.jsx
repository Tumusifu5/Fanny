import React from "react";
import { useState } from "react";
export default function FromValidation(){
  const [form,setform] = useState({
    email:"",
    password:""
  })

  const [error,setError] = useState({})
  const handleChange = (e)=>{
    setform({
      ...form,
      [e.target.name]:e.target.value
    });
  };
  const validate = () =>{
    let newError = {};

    //email validation 
     if(!form.email){
      newError.email = "email is required"
     }else if(!form.email.includes("@")){
      newError.email = "email is not valid"
     }
     // password validation
     if(!form.password){
      newError.password = "password is required"
     }else if(form.password.length<6){
      newError.password = "password must be at least 6 digit "
     }
     return newError


  };
  const handleSubmite = ()=>{
    e.preventDefault();
    const validationError = validate();
    if(Object.keys(validationError).length>0){
      setError(validationError)
    }else{
      console.log("Form submited",form)
      setError({});
    }
  };
  return(
    <div >
      <h1>Form validation</h1>
      <form onSubmit={handleSubmite}>
        <div>
          <input type="text"
          name="email"
          value={form.email}
          placeholder="Enter your email"
          onChange={handleChange}
          style={{border:"200px"}}
           />
           <p style={{color:"red"}}> {error.email}</p>
        </div>

        <div>
          <input type="password" 
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="password"
          style={{border:"200px"}}
           />
           <p style={{color:"red"}}>{error.password}</p>
        </div>
        <button type="submite" >Submite</button>

      </form>



    </div>
  )


}