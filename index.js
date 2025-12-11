import express from 'express';
import bodyParser from 'body-parser';
const app= express();
const port =5000;

app.use(bodyParser.json());
import userRoutes from './routes/users.js';


app.use('/users',userRoutes);
//get method
app.get("/",(req,res)=>{
  console.log('[test]!');
  res.send('hello from homepage');
})

//submit post method cant use browser bcoz its for get for post we need software=postman


app.listen(port,()=> console.log(`Server running on port : http://localhost: ${port}`))

