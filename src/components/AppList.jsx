export default function AppList({apps,deleteApp,editApp}){

 return(

<div className="apps">

 {apps.map(app=>(
<div key={app._id} className="card">

 <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
   <img src={app.icon} style={{}}/>

   <div>
     <h4 style={{color:'black'}}>{app.name}</h4>
     <p style={{color:'black'}}>🎁 Bonus: {app.bonus}</p>
     <p style={{color:'black'}}>🏦 Withdraw: {app.withdraw}</p>
   </div>
 </div>

 <div className="actions">
   <button onClick={()=>editApp(app)}>Edit</button>
   <button onClick={()=>deleteApp(app._id)}>Delete</button>
 </div>

</div>
 ))}

</div>

 )
}