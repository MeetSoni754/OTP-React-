import { useRef } from "react"

function App(){

const input1=useRef()
const input2=useRef()
const input3=useRef()
const input4=useRef()

function handleChange(e,next){
if(e.target.value.length===1 && next){
next.current.focus()
}
}

function handleBack(e,prev){
if(e.key==="Backspace" && e.target.value==="" && prev){
prev.current.focus()
}
}

return(

<div style={{height:"100vh",display:"flex",justifyContent:"center",alignItems:"center"}}>

<div style={{display:"flex",width:"850px",background:"white",borderRadius:"14px",overflow:"hidden",boxShadow:"0 20px 40px rgba(0,0,0,0.1)"}}>

<div style={{flex:"1",background:"linear-gradient(135deg,#000000,#000000)",color:"white",padding:"50px",display:"flex",flexDirection:"column",justifyContent:"center"}}>

<h2 style={{fontSize:"28px",marginBottom:"15px"}}>Secure Login</h2>

<p style={{fontSize:"14px",lineHeight:"22px"}}>
Your security is our priority.  
We have sent a one time password to your registered phone number.
</p>

</div>

<div style={{flex:"1",padding:"50px",textAlign:"center"}}>

<h2 style={{marginBottom:"10px"}}>OTP Verification</h2>

<p style={{fontSize:"14px",color:"#6b7280",marginBottom:"30px"}}>
Enter the 4 digit code
</p>

<div style={{display:"flex",gap:"12px",justifyContent:"center",marginBottom:"25px"}}>

<input maxLength="1" ref={input1} onChange={(e)=>handleChange(e,input2)} style={{width:"55px",height:"55px",fontSize:"22px",textAlign:"center",border:"2px solid #e5e7eb",borderRadius:"8px"}}/>

<input maxLength="1" ref={input2} onChange={(e)=>handleChange(e,input3)} onKeyDown={(e)=>handleBack(e,input1)} style={{width:"55px",height:"55px",fontSize:"22px",textAlign:"center",border:"2px solid #e5e7eb",borderRadius:"8px"}}/>

<input maxLength="1" ref={input3} onChange={(e)=>handleChange(e,input4)} onKeyDown={(e)=>handleBack(e,input2)} style={{width:"55px",height:"55px",fontSize:"22px",textAlign:"center",border:"2px solid #e5e7eb",borderRadius:"8px"}}/>

<input maxLength="1" ref={input4} onKeyDown={(e)=>handleBack(e,input3)} style={{width:"55px",height:"55px",fontSize:"22px",textAlign:"center",border:"2px solid #e5e7eb",borderRadius:"8px"}}/>

</div>

<button style={{width:"100%",padding:"13px",background:"#000000",color:"white",border:"none",borderRadius:"8px",fontSize:"15px"}}>
Verify OTP
</button>

<p style={{marginTop:"18px",fontSize:"13px",color:"#6b7280"}}>
Didn't receive the code? <span style={{color:"#000000",cursor:"pointer"}}>Resend</span>
</p>

</div>

</div>

</div>

)
}

export default App