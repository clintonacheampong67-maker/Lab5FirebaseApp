import React,{useState} from "react";
import {View,TextInput,Button} from "react-native";
import {db} from "../firebase";
import {addDoc,collection,serverTimestamp} from "firebase/firestore";

export default function AddNoteScreen({route,navigation}){
 const{uid}=route.params;
 const[note,setNote]=useState("");

 const save=async()=>{
  await addDoc(collection(db,"notes",uid,"items"),{
   noteText:note,
   timestamp:serverTimestamp()
  });
  navigation.navigate("NotesList",{uid});
 }

 return(
 <View style={{padding:20}}>
 <TextInput placeholder="Enter a quick note" value={note} onChangeText={setNote} style={{borderWidth:1,marginVertical:10,padding:8}}/>
 <Button title="Save Note" onPress={save}/>
 </View>);
}