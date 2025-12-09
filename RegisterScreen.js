import React,{useState} from "react";
import {View,TextInput,Button} from "react-native";
import {auth,db} from "../firebase";
import {createUserWithEmailAndPassword} from "firebase/auth";
import {setDoc,doc} from "firebase/firestore";

export default function RegisterScreen(){
 const[first,setFirst]=useState("");
 const[last,setLast]=useState("");
 const[phone,setPhone]=useState("");
 const[email,setEmail]=useState("");
 const[password,setPassword]=useState("");

 const registerUser=async()=>{
  const res = await createUserWithEmailAndPassword(auth,email,password);
  await setDoc(doc(db,"users",res.user.uid),{
   first,last,phone,email
  });
  alert("User Registered!");
 }

 return(
 <View style={{padding:20}}>
 <TextInput placeholder="First Name" value={first} onChangeText={setFirst} style={{borderWidth:1,marginVertical:10,padding:8}}/>
 <TextInput placeholder="Last Name" value={last} onChangeText={setLast} style={{borderWidth:1,marginVertical:10,padding:8}}/>
 <TextInput placeholder="Phone Number" value={phone} onChangeText={setPhone} style={{borderWidth:1,marginVertical:10,padding:8}}/>
 <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{borderWidth:1,marginVertical:10,padding:8}}/>
 <TextInput placeholder="Password" value={password} secureTextEntry onChangeText={setPassword} style={{borderWidth:1,marginVertical:10,padding:8}}/>
 <Button title="Register User" onPress={registerUser}/>
 </View>);
}