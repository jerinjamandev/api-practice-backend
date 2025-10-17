const express = require('express')
const app = express()
var cors = require('cors')
const port = 3000


app.use(cors())
app.use(express.json())




const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://Foodcart-DB:KxV9qCIkNS7YJdkr@cluster0.krwvujo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const DB=client.db('fooddb')
    const foodcollection=DB.collection('foodmenu')
   
    app.get('/food',async(req,res)=>{
      
      const result=await foodcollection.find().toArray()
      res.send(result)
    })

  app.get('/food/:id',async(req,res)=>{

    const foodid=req.params.id
    const fooditem=await foodcollection.findOne({_id:new ObjectId(foodid)})
    res.send (fooditem)
  })



    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
  }
}
run().catch(console.dir);





app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


