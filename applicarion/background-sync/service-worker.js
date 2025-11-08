// service-worker.js
self.addEventListener("install", (event) => {
  console.log("Service Worker installed");
});

self.addEventListener("activate", (event) => {
  console.log("Service Worker activated");
});

self.addEventListener("sync", (event) => {
  if (event.tag === "sync-data") {
    event.waitUntil(syncData());
  }
});

async function syncData() {
  console.log("Syncing data...");
  try {
    // Simulate sending data to the server
    const response = await fetch("/sync-endpoint", {
      method: "POST",
      body: JSON.stringify({ data: "test data" }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      console.log("Data synced successfully");
    } else {
      console.error("Sync failed:", response.status);
    }
  } catch (error) {
    console.error("Sync failed:", error);
    // If the network is down, this will fail, and the sync will retry later.
  }
}
