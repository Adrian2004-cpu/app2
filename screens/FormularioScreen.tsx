import { Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function FormularioScreen() {
    const [nombre, setnombre] = useState("")
    const [edad, setedad] = useState(0)
    const [genero, setgenero] = useState(false)


    function mensaje(){


        let gen ="Masculino"
        if(genero){
            gen="Femenino";

        }
        //Alert.alert("Mensaje","Se ha guardado la informacion") // para movil
       // alert("El usuario" + nombre + "se ha registrado",)
        alert(`El usuario:${nombre} con ${edad} años  y genero ${gen}  se ha registrado`,)// para pc  manera manual
    }
  return (
    <View>
      <Text>FormularioScreen</Text>
      <TextInput placeholder='Ingresa el nombre'
      onChangeText={(texto) => setnombre(texto)}
      style={styles.input}
      
      />
      <TextInput placeholder='Ingresa el edad'
         onChangeText={(texto) => setedad(+texto)}
          style={styles.input}
         
      />
      <View style={styles.fila}>
      <Text>Género(M)</Text>
      <Switch value ={genero}
      onValueChange={(valor)=> setgenero(valor)}
      />
         <Text>Género(F)</Text>
      </View>
    
    <Button title='Guardar' onPress={mensaje}/>

      
    </View>
  )
}

const styles = StyleSheet.create({

    fila:{
 flexDirection:'row',
 alignItems:'center'
    },
    input:{

        backgroundColor :"#be184a66",
        fontSize:20,
        margin:5
    }
})
