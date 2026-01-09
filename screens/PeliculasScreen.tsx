import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CardPelicula from '../components/CardPelicula'

export default function PeliculasScreen() {
  //variable

  let URL="https://jritsqmet.github.io/web-api/peliculas3.json"
const [peliculas, setpeliculas] = useState([])//va ser u arreglo)
//ccargue automacitcame

useEffect(() => {
  leer()
  //console.log(peliculas);     
 
}, [])

async function leer(){
     const resp = await fetch(URL);
      const json = await resp.json();
      setpeliculas(json.peliculas);
  }
  return (
    <View>
      <Text>Peliculas</Text>
      <FlatList
      //2 parametros esenciales
      data={peliculas}
      renderItem={({item}: any)=>
        <CardPelicula pelicula={item}/>
    
    }
      
      />
    </View>
  )
}

const styles = StyleSheet.create({})