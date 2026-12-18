
const readline = require('readline')
const bcrypt = require('bcryptjs')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

rl.question('Enter your video upload password: ', async (password) => {
  if (!password || password.length < 12) {
    console.log('Password must contain at least 12 characters.')
    rl.close()
    return
  }

  const hash = await bcrypt.hash(password, 12)

  console.log('\nYour password hash:\n')
  console.log(hash)

  rl.close()
})
