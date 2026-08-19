const orders=[];
export default async function handler(req,res){
  const id=(req.url||"").split("/").filter(Boolean).pop();
  if(req.method==="GET") return res.status(200).json(orders);
  if(req.method==="POST"){
    const b=req.body||{}; const order={...b,id:"JG-"+Date.now().toString().slice(-7),status:"NEW",createdAt:new Date().toISOString()};
    orders.unshift(order); return res.status(201).json({ok:true,orderId:order.id});
  }
  if(req.method==="PATCH"){
    const o=orders.find(x=>x.id===id); if(!o)return res.status(404).json({error:"not found"});
    Object.assign(o,req.body||{}); return res.status(200).json(o);
  }
  return res.status(405).json({error:"method not allowed"});
}