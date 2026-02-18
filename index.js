(async () => {
  require('dotenv').config()
  const fs = require('fs/promises')
  const path = require('path')

  global.__basedir = __dirname
  global.__storageDir = path.join(__dirname, "storage")
  global.__shodanJson = path.join(__storageDir, "shodan.json")

  const ip_explore = process.env.IP
  const ShodanInfo = require(path.join(__basedir, "src", "services",  "shodan.js"))
  const client = new ShodanInfo()
  try{
    const IPinfo = await client.getShodan(String(ip_explore))
    console.log(IPinfo)
    await fs.writeFile(__shodanJson, JSON.stringify(IPinfo, null, 2), "utf8")
  }
  catch (error){
    console.error("An error occurred:", error.message)
    process.exit(1) 
  }
})()
