class ShodanInfo {
  async getShodan(ip_explore) {
    try {
      const url = `https://internetdb.shodan.io/${encodeURIComponent(ip_explore)}`

      const response = await fetch(url)
      if (!response.ok) {
        const text = await response.text()
        throw new Error(`HTTP ${response.status} ${response.statusText}: ${text}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error("Fetch error:", error)
      throw error
    }
  }
}
module.exports = ShodanInfo