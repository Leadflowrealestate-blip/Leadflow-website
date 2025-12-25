
const express = require('express')
const app = express()

app.use(express.json())

app.post('/api/lead', (req,res)=>{
  const { budget } = req.body
  if(budget >= 500000) return res.json({ accepted:true })
  res.status(403).json({ rejected:true })
})

app.listen(4000, ()=>console.log('Backend running'))
