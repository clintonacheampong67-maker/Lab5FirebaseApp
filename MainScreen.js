import React,{useState} from "react";
import {View,Text,TextInput,Button} from "react-native";

export default function MainScreen({navigation}){
 const[email,setEmail]=useState("");
 const[password,setPassword]=useState("");
 return(
 <View style={{padding:20}}>
 <Text style={{fontSize:26,fontWeight:"bold"}}>Lab 5 - clinton_acheampong</Text>
 <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{borderWidth:1,marginVertical:10,padding:8}}/>
 <TextInput placeholder="Password" value={password} secureTextEntry onChangeText={setPassword} style={{borderWidth:1,marginVertical:10,padding:8}}/>
 <Button title="Login" onPress={()=>navigation.navigate("Login",{email,password})}/>
 <View style={{height:10}}/>
 <Button title="Register" onPress={()=>navigation.navigate("Register")}/>
 </View>);
}