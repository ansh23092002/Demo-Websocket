<template>
  <div class="p-6">
    <h1 class="text-xl font-bold mb-4">Vue + websocket.IO (Manual Connect)</h1>

    <!-- Connect button -->
    <div class="mb-4">
      <button
        @click="connectwebsocket"
        class="bg-green-500 text-white px-4 py-2 rounded"
      >
        Connect with Token
      </button>
    </div>

    <!-- Message input -->
    <div class="flex gap-2 mb-4">
      <input
        v-model="message"
        @keyup.enter="sendMessage"
        placeholder="Type a message"
        class="border p-2 rounded flex-1"
      />
      <button
        @click="sendMessage"
        class="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Send
      </button>
    </div>

    <!-- Message list -->
    <ul class="space-y-2">
      <li
        v-for="(msg, index) in messages"
        :key="index"
        class="bg-gray-100 p-2 rounded"
      >
        {{ msg }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import server from "@/socket/socket";
import { ref, onUnmounted } from "vue";

const message = ref("");
const messages = ref([]);

let serverCall = server();


// Function to connect websocket on button click
// const connectwebsocket = () => {
//   // if (websocket && websocket.connected) {
//   //   console.log("⚡ Already connected");
//   //   return;
//   // }


//   websocket.onmessage("connection", () => {
//     console.log("✅ Connected with token:");

//   });

//  websocket.on("connect_error", (err) => {
//     console.error("❌ Connection failed:", err.message);1 ``
//   });

//  websocket.on("server_message", (msg) => {
//     console.log("✅ Connected with token:");
//     messages.value.push(msg);
    
//   });

// };

// send message
// const sendMessage = () => {
//   if (websocket && websocket.connected  ) {
//     websocket.emit("chat message", message.value);
//     message.value = "";
//   } else {
//     console.warn("⚠️ Not connected to server");
//   }
// };

// cleanup when component unmounts
// onUnmounted(() => {
//   if (websocket) {
//     websocket.disconnect();
//   }
// });
</script>
