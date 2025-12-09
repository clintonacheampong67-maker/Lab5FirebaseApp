import React,{useState,useEffect} from "react";
import {View,Text,Button} from "react-native";
import {db} from "../firebase";
import {doc,getDoc} from "firebase/firestore";

export default function DashboardScreen({route,navigation}){
 const{uid}=route.params;
 const[user,setUser]=useState(null);

 useEffect(()=>{
  const load=async()=>{
   const snap=await getDoc(doc(db,"users",uid));
   setUser(snap.data());
  };
  load();
 },[]);

 if(!user) return <Text>Loading...</Text>;

 return(
 <View style={{padding:20}}>
 <Text style={{fontSize:26,fontWeight:"bold"}}>Welcome, {user.first} {user.last}!</Text>
 <Text>Email: {user.email}</Text>
 <Text>Phone: {user.phone}</Text>
 <Text>UserID: {uid}</Text>
 <Button title="Add Note" onPress={()=>navigation.navigate("AddNote",{uid})}/>
 </View>);
}