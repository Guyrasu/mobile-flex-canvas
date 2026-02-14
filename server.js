const express = require('express')
const path = require('path')
const app = express()
const PORT = 3000

// Serve static files ffrom the 'public' directory
app.use(express.static('public'))

app.listen(PORT, '0.0.0.0', () => {
    console.log(`
        Game Server Running!
        Local: http://localhost:${PORT}
        Android: http://<YOUR_IP_ADDRESS>:${PORT}
        `)
})

