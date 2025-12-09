import React,{useState} from "react";
import {View,Text,Button} from "react-native";
import {auth} from "../firebase";
import {signInWithEmailAndPassword,sendEmailVerification} from "firebase/auth";

export default function LoginScreen({route,navigation}){
 const{email,password}=route.params;
 const[needsVerify,setNeedsVerify]=useState(false);

 const handleLogin=async()=>{
  const res = await signInWithEmailAndPassword(auth,email,password);
  if(!res.user.emailVerified){
   setNeedsVerify(true);
   return;
  }
  navigation.navigate("Dashboard",{uid:res.user.uid});
 }

 return(
 <View style={{padding:20}}>
 <Button title="Login Now" onPress={handleLogin}/>
 {needsVerify && (
  <>
   <Text style={{marginTop:20,fontSize:18}}>Your email is not verified.</Text>
   <Button title="Send Verification Email Again" onPress={()=>sendEmailVerification(auth.currentUser)}/>
  </>
 )}
 </View>);
}