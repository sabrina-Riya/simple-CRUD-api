import express from 'express';
import { v4 as uuidv4 } from 'uuid';



 // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'
const router= express.Router();
let users=[]
router.get('/',(req,res)=>{
  res.send (users);
 
})


router.post('/',(req,res)=>{
  //console.log(req.body);
  const user=req.body;
  //const userids=uuidv4();
  //const userWithid={...users,id:uuidv4()}
 
  users.push({...user,id:uuidv4()});

  console.log(`user with name ${user.lastname} found and attached here`);

  res.send("post reached");
});

router.get('/:id',(req,res)=>{
  //like the prefix +end=endpoint, so use / only coz if we put /user in the router will be-/users/users
  //console.log(req.params);
  const{ id}=req.params;
  const foundId=users.find((user)=> user.id===id);
  res.send(foundId);
})

router.delete('/:id',(req,res)=>{
  const {id}=req.params;
  const del=users.filter((user)=> user.id !=id );
  res.send(`user with id ${ id} got deleted:`);

  
})

//partial modification- server client both modiication
router.patch('/:id',(req,res)=>{
  const {id}=req.params;
  const {firstname,lastname,age}=req.body;
  const user=users.find((user)=> user.id===id);
  if(firstname){
    user.firstname=firstname;  }

  if(lastname){
    user.lastname=lastname;
  }
  if(age){
    user.age=age;
  }
  res.send(`user with id ${id} has been updated`);


   
})
export default router;





///user/2-> here extra sruff is parameter or param can be accessed by req.params
//post e req.body to access the entire info


//to completely overwrite something we use put method and to partially do it patch












/* so in the router there will be root always and the prefix is gonna be in the main page for all case
Router path '/' → always the root of that router

Prefix in app.use('/prefix', router) → applied from the main app

So the full URL = prefix + router path.

so prefix is written as / something
 so '/'+ '/user'='/user'


*/