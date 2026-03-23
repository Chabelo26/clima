import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Pressable,TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
const [busqueda, setBusqueda] = useState('');
const [clima, setClima] = useState('soleado');
const [temperatura, setTemperatura] = useState('30°C');
const [imagen, setImagen] = useState(require('./assets/Soleado.jpeg'));
const [fondo, setFondo] = useState('#FFD54F');

const cambioSoleado = () => {
  
  setClima('Soleado');
  setTemperatura('30°C');
  setImagen(require('./assets/Soleado.jpeg'));
  setFondo('#FFD54F');
};

const cambioNublado = () => {
  setClima('Nublado');
  setTemperatura('22°C');
  setImagen(require('./assets/Nublado.jpeg'));
  setFondo('#90A4AE');
};

const cambioLloviendo = () => {
  setClima('Lloviendo');
  setTemperatura('18°C');
  setImagen(require('./assets/Lluvia.jpeg'));
  setFondo('#4FC3F7');
};

const cambioTormenta = () => {
  setClima('Tormenta');
  setTemperatura('16°C');
  setImagen(require('./assets/Tormenta.jpeg'));
  setFondo('#616161');
};

  return (
  <View style={[styles.container, { backgroundColor: fondo }]}>
      <StatusBar style="auto" />
      <TextInput placeholder="Buscar ciudad..." value={busqueda} 
      onChangeText={setBusqueda} style={styles.buscador}/>
        <View style={styles.ImagenContainer}>
          <Image source={imagen} style={styles.imagenClima} />
          <Text style={styles.temperatura}>{temperatura}</Text>
          <Text style={styles.mensaje}>{clima}</Text>
        </View>
        <View style={styles.butonContainer}>
          <Pressable style={styles.botonSoleado}onPress={cambioSoleado}>
          <Text style={styles.textoboton}>Esta soleado</Text>
          </Pressable>
          <Pressable style={styles.botonNublado}onPress={cambioNublado}>
          <Text style={styles.textoboton}>Esta nublado</Text>
          </Pressable>
          <Pressable style={styles.botonLloviendo}onPress={cambioLloviendo}>
          <Text style={styles.textoboton}>Esta lloviendo</Text>
          </Pressable>
          <Pressable style={styles.botonTormenta}onPress={cambioTormenta}>
          <Text style={styles.textoboton}>Hay tormenta</Text>
          </Pressable>
            </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 60,
  },

  buscador: {
    width: '85%',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 25,
    marginBottom: 20,
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  ImagenContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },

  imagenClima: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },

  temperatura: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },

  mensaje: {
    fontSize: 20,
    color: '#fff',
    marginTop: 5,
  },

  butonContainer: {
    width: '90%',
    gap: 10,
  },

  textoboton: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  botonSoleado: {
    backgroundColor: '#FFA000',
    padding: 15,
    borderRadius: 15,
  },

  botonNublado: {
    backgroundColor: '#607D8B',
    padding: 15,
    borderRadius: 15,
  },

  botonLloviendo: {
    backgroundColor: '#0288D1',
    padding: 15,
    borderRadius: 15,
  },

  botonTormenta: {
    backgroundColor: '#37474F',
    padding: 15,
    borderRadius: 15,
  },
});