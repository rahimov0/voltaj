// Bağlantı ayarları. Kendi sunucuna geçmek için yalnızca bu dosyayı değiştir.
window.VOLTAJ_AYAR = {
  // El sıkışma ve yedek kanal (WebSocket üzerinden MQTT, wss:// olmalı)
  mqtt: ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'],
  // Doğrudan bağlantı. Kendi sunucunda bu satırın yerine şunlar gelir (sunucu/README.md):
  //   jeton: 'https://ALAN/jeton', ice: []
  // Bu dosyayı herkes okuyabilir, buraya TURN ya da MQTT şifresi yazma.
  ice: [{ urls: 'stun:stun.l.google.com:19302' }]
};
