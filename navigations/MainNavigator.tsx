import { createStackNavigator } from '@react-navigation/stack';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import WelcomeScreen from '../screens/WelcomeScreen';
import FormularioScreen from '../screens/FormularioScreen';
import { NavigationContainer } from '@react-navigation/native';
import PeliculasScreen from '../screens/PeliculasScreen';
import JuegosScreen from '../screens/JuegosScreen';
import MusicaScreee from '../screens/MusicaScreee';

const Top= createMaterialTopTabNavigator()
const Stack= createStackNavigator()
const Drawer = createDrawerNavigator()

function MyStack(){
    return(
    <Stack.Navigator 
    //initialRouteName='Drawer'
    screenOptions={{headerShown:false}}>
        <Stack.Screen name = 'Welcome' component={WelcomeScreen}/>
        <Stack.Screen name='Drawer' component={MyDrawer}/>
    </Stack.Navigator>
    )
}

function MyDrawer(){
    return(
        <Drawer.Navigator initialRouteName='Multimedia'>
        <Drawer.Screen name='Formulario' component={FormularioScreen}/>
        <Drawer.Screen name ='Multimedia' component={Mytop}/>
        
        </Drawer.Navigator>
    )

}

function Mytop(){
    return(
        <Top.Navigator>
            <Top.Screen name = 'Pelicula'component={PeliculasScreen}/>
            <Top.Screen name = 'Juegos' component={JuegosScreen}/>
            <Top.Screen name='Musica' component={MusicaScreee}/>
        </Top.Navigator>
    )
}

export default function MainNavigator(){
    return(
        <NavigationContainer>
        <MyStack/>
        </NavigationContainer>
    )

}