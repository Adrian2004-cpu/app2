import { FlatList, StyleSheet, Switch, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CardJuegos from '../components/CardJuegos';

export default async function JuegosScreen() {

  let URL ="https://jritsqmet.github.io/web-api/video_juegos.json"
  const [juegos, setjuegos] = useState([])
  const [horizontal, sethorizontal] = useState(true)

  useEffect(() => {
   leer()
   console.log(juegos);
   
  }, [])

 async function leer(){
     const resp = await fetch(URL);
      const json = await resp.json();
      setjuegos(json.videojuegos);
  }
  return (
    <View>
      <Text>Juegos</Text>
      <Switch
      value={horizontal}
      onValueChange={(valor)=> sethorizontal(valor)}
      
      />
      <FlatList
      data={juegos}
      renderItem={({item}:any)=>
 <CardJuegos  juegos ={item}/>
      }
      horizontal={false}
      
      />

  </View>
  )
}

const styles = StyleSheet.create({})