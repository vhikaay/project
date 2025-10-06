const express = require('express')
const app = express();
const port = 3000;

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Halaman form register
app.get('/register', function (req, res) {
  res.send(`
    <form action='/register' method='post'>
      <h1>HALAMAN REGISTER</h1>
      <div>
        Email:
        <input type='text' name='alamat_email'/>
      </div>

      <div>
        Password:
        <input type='password' name='Password'/>
      </div>

      <div>
        Username:
        <input type='text' name='ngaran'/>
      </div>

      <button type='submit'>REGISTER</button>
    </form>
  `)
})


app.post('/register', function (req, res) {
  console.log(req.body)
  res.send(`
    <h1>HALAMAN UNTUK MEMPEROSES DATA</h1>
    <p>Email: ${req.body.alamat_email}</p>
    <p>Password: ${req.body.Password}</p>
    <p>Username: ${req.body.ngaran}</p>
  `)
})

