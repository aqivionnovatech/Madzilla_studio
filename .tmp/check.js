const http=require("http");
http.get("http://localhost:3000/style.css",(r)=>{let d="";r.on("data",c=>d+=c);r.on("end",()=>{
const i=d.indexOf(".hero-bg img");console.log(d.slice(i,i+400));});});
