import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function CardJuegos(props : any) {

  console.log(props);
  
  return (
    <View style={styles.container}>
      <Text style={styles.jg1} >{props.juegos.titulo}</Text>
      <Image
      source={{uri: props.juegos.imagen}}
      style={styles.img}
      />
    </View>
  )
}

const styles = StyleSheet.create({

img:{
height:"85%",
width:"50%",
resizeMode:'contain'


    },

    jg1:{
        fontSize:25,
        color:"#0ddf4cff",
        textAlign:'center'

    },


container:{
    backgroundColor:"#666",
    height:250,
    margin:5
}

})