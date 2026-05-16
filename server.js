
const http = require ("http")
const server = http.createServer((req,res) =>{

  if(req.url==="/"){
    res.setHeader("Content-Type", "text/html")
    res.write(`
 <center>
  <h2> gautam your in home page text.  </h2>
 </center>

      `);
      res.end()
  }


  if(req.url==="/contact-us"){
    res.setHeader("Content-Type", "text/html")
    res.write(`
      <input type="text" name="name" placeholder="Enter name" required />
      <button type="submit">  Submit </ button>
      `)
      res.end()

  }


  if(req.url==="/about"){

    res.write(" this a about page")
    res.end()
  }


})
const PORT = 3000;
server.listen( PORT, () =>{
  console.log(`server running on address http://localhost:${PORT}`);
  
})