import { WebSocketServer } from "ws"

// Start server on port 8086
const wss = new WebSocketServer({ port: 8086 })

wss.on("connection", (ws) => {
  console.log("✅ Client connected")

  // Send a welcome message
  ws.send("Hello from WebSocket server 👋")

  // Listen for messages from client
  ws.on("message", (msg) => {
    console.log("📩 Received:", msg.toString())
    ws.send("Echo: " + msg.toString())
  })

  // When client disconnects
  ws.on("close", () => {
    console.log("❌ Client disconnected")
  })
})

console.log("🚀 WebSocket server running on ws://localhost:8086")
