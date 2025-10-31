import { View, Text, StyleSheet, ScrollView, StatusBar, Platform, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router';
import { useNotes } from '@/src/context/Notescontext';

type user={
    title:string;
    desc:string;
}
const Task = () => {
    const router = useRouter()
    const [saveData,setSaveData] = useState<user>({
        title:'',
        desc:''
    })
    const { setNotes, notes } = useNotes();
    const handleSave=()=>{
        if(!(saveData.title.trim()) || !(saveData.desc.trim())){
            Alert.alert("Enter the feilds");
            return;
        }
        setNotes([...notes,saveData])
        setSaveData({title:'',desc:''})
        router.push({pathname:'/'})
    }
    
  return (
    <ScrollView>
        <View style={styles.container}>
            <StatusBar barStyle={'dark-content'}/>
            <View style={styles.header}>
                <Text style={styles.notetxt}>Add Note</Text>
            </View>
            <View style={styles.inputbtn}>
                <View>
                    <Text style={styles.inputtxt}>Title</Text>
                    <TextInput
                    style={styles.titleinput}
                    value={saveData.title}
                    onChangeText={(txt)=>setSaveData((prev)=>({...prev,title:txt}))}
                    />
                </View>
                <View style={styles.description}>
                    <Text style={styles.inputtxt}>Description</Text>
                    <TextInput
                    style={styles.descinput}
                    value={saveData.desc}
                    onChangeText={(txt)=>setSaveData((prev)=>({...prev,desc:txt}))}
                    />
                </View>
                <View>
                    <TouchableOpacity style={styles.savebtn} onPress={handleSave}>
                        <Text style={styles.btntxt}>Save Note</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    </ScrollView>
  )
}

export default Task

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight :0,
    },
    header:{
        marginTop:60,
    },
    notetxt:{
        fontSize:42,
        fontWeight:600
    },
    inputbtn:{
        marginTop:40,
        width:'90%',
        flexDirection:'column',
        gap:30,
        alignItems:'center',
        padding:30,
        backgroundColor:'#dfe8f0ff',
        borderRadius: 8,
    },
    titleinput:{
        borderWidth: 1,
        borderColor: 'none',
        borderRadius: 8,
        width:300
    },
    descinput:{
        borderWidth: 1,
        borderColor: 'none',
        borderRadius: 8,
        width:300,
        height:80,
    },
    inputtxt:{
        fontSize:20,
        fontWeight:600
    },
    savebtn:{
        borderWidth:1,
        width:280,
        height:40,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:'#94d2bd',
        borderRadius: 8,
    },
    btntxt:{
        fontSize:22,
        fontWeight:600
    },
    description:{}
})