import React from 'react';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function HomeScreen() {
  
  const baglantiyiTestEt = () => { 
    
    const arkadasiminLinki = 'https://trout-sixteen-cornea.ngrok-free.dev/test-et';

    fetch(arkadasiminLinki)
      .then((cevap) => cevap.json())
      .then((veri) => {
        // Python'dan gelen mesajı telefonda pop-up olarak gösterir
        Alert.alert("Başarılı! Python'dan Cevap Geldi:", veri.mesaj);
      })
      .catch((hata) => {
        Alert.alert("Hata!", "Arkadaşının sunucusuna bağlanılamadı. Linki kontrol edin.");
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>Gıda Analiz 🌿</Text>
      <Text style={styles.altYazi}>Kabloları test etmeye hazır mıyız?</Text>
      
      <Button title="Python'a Sinyal Gönder" onPress={baglantiyiTestEt} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  baslik: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  altYazi: { fontSize: 16, color: '#666', marginBottom: 20 }
});