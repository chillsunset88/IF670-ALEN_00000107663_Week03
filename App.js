import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Counter from "./Counter";
import Profile from "./Profile";

export default function App() {
  
  const [nama, setNama] = useState(0);
  const [displayData, setDisplayData] = useState({nama:'Anonymous', umur: 0});
  const buttonPassvalue = (umur) => {
    setDisplayData({nama: nama, umur: umur});
  }

  return (
    <View style={styles.container}>
      <Profile nama={displayData.nama} umur={displayData.umur}/>
      <TextInput
        style = {styles.input}
        placeholder = "Masukkan nama anda"
        value = {nama}
        onChangeText={(text) => setNama(text)}
      />
      <Counter 
        onPassValue={buttonPassvalue}
      />
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    width: 250,
    height: 40,
    borderColor: 'black',
  },
});
