// Bağlantı ayarları. Kendi sunucuna geçmek için yalnızca bu dosyayı değiştir.
window.VOLTAJ_AYAR = {
  // El sıkışma ve yedek kanal (WebSocket üzerinden MQTT, wss:// olmalı)
  mqtt: ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'],
  // Doğrudan bağlantı. TURN eklemek kısıtlı ağlarda da doğrudan bağlantı sağlar:
  // { urls: 'turn:sunucun.com:3478', username: '...', credential: '...' }
  ice: [{ urls: 'stun:stun.l.google.com:19302' }]
};
