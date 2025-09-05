

const currentRootUrl ="https://ttx752jb-8086.inc1.devtunnels.ms"
const modifiedOrigin = currentRootUrl.replace(/^https?:\/\//, '')

var root = 'wss://' + modifiedOrigin + '/websocket/ws'

console.log(root)

const server =()=>{

const websocket = new WebSocket( root);
 websocket.onopen = () => {
   console.log('helo')
 }
 
 websocket.onmessage = (data) => {
   console.log(data.data)
 }
}
 export default  server;
