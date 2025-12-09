import React,{useState,useEffect} from "react";
import {View,Text,ScrollView} from "react-native";
import {db} from "../firebase";
import {collection,getDocs,query,orderBy} from "firebase/firestore";

export default function NotesListScreen({route}){
 const{uid}=route.params;
 const[notes,setNotes]=useState([]);

 useEffect(()=>{
  const load=async()=>{
   const q=query(collection(db,"notes",uid,"items"),orderBy("timestamp","desc"));
   const snap=await getDocs(q);
   setNotes(snap.docs.map(d=>d.data()));
  };
  load();
 },[]);

 return(
 <ScrollView style={{padding:20}}>
  {notes.map((n,i)=>(
   <Text key={i} style={{fontSize:18,marginBottom:10}}>• {n.noteText}</Text>
  ))}
 </ScrollView>);
}