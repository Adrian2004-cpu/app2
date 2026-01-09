import { Alert, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'

export default function MusicaScreee() {

  const [cancion, setcancion] = useState("")
  const [tiempo, settiempo] = useState(0.0)
  const [genero, setgenero] = useState("")
  const [aceptar, setaceptar] = useState(false)


function guardar(){


  if(cancion.trim()==""){
Alert.alert("Error en mensaje")

///valor de guardar

  }
  if(aceptar && cancion.trim()!=""){
    Alert.alert("Mensaje","Cancion guardada")

  }else{
    Alert.alert("Error","Se debe aceptar las condiciones")
  }
}

useEffect(() => {
  if(tiempo>=6){
    Alert.alert("error","El tiempo es de 6 minutos")

  }
 
}, [tiempo])


  return (
    <View>
      <Text>Musica</Text>
<TextInput
placeholder='Ingresar Cancion'
style={styles.input}
onChangeText={(texto)=>setcancion(texto)}
/>
<TextInput
placeholder='Ingresar tiempo'
style={styles.input}
onChangeText={(texto)=>settiempo( +texto)}

/>


<TextInput
placeholder='Ingresar genero'
style={styles.input}
onChangeText={(texto)=>setgenero(texto)}

/>


<Text>Acepta los terminos</Text>
<Switch
value={aceptar}
onValueChange={(valor)=>setaceptar(valor)}
/>

<Button title='Guardar'onPress={()=>guardar()}/>

    </View>
  )
}

const styles = StyleSheet.create({
input:{
  fontSize:30,
  backgroundColor:"#666",
  margin:5
}


})