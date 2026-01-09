import { Button, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function CardPelicula(props : any) {
 //console.log(props.pelicula.imagen);
 const [verModal, setverModal] = useState(false)
 


  return (
    <TouchableOpacity 
    onPress={()=> setverModal(true)}
    style={styles.container}>
      <Text>{props.pelicula.titulo}</Text>
      <Image 
      style={styles.img}
      source={{ uri: props.pelicula.imagen }} />



      {/*-------Modal--*/}
      <Modal visible={verModal} transparent >

        <View style={styles.modal}>
            <View style={styles.modalContainer}>
        <Text>Detalles</Text>
        <Text>{props.pelicula.titulo}</Text>
        <Image
        style={styles.img2}
        source={{uri: props.pelicula.imagen}}/>
        <Text>{props.pelicula.descripcion}</Text>
      
        <Button title='cerrar' 
        onPress={()=>setverModal(false)}/>
        </View>
        
        </View>


      </Modal>
  </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    img2:{
 height:300,
 width:100,
 resizeMode:'center'
    },

    modalContainer:{
        backgroundColor:"#0e58f7ff",
        height:400,
        width:"80%",
        borderRadius:20,
        padding:20

    },
    modal:{
        backgroundColor:"#666666ff",
        flex:1,
        justifyContent:'center',
        alignItems:'center'

    },
    img:{
        height:"80%",
        width:"30%",
        resizeMode:'center'

    },

    container:{
        backgroundColor:"#1481dbff",
        height:200,
        margin:5

    }
})