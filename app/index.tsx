import { useNotes } from "@/src/context/Notescontext";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type user ={
  title:string;
  desc:string;
}
export default function Index() {
  const router = useRouter();
  const {notes,setNotes} = useNotes();
  const handleDel =(item:user)=>{
    const res = notes.filter(c=>c.title !== item.title)
    setNotes(res)
  }
  return (
    <ScrollView>
      <View style={styles.container}>
        <StatusBar barStyle={'dark-content'}/>
        <View style={styles.managebtn}>
          <View>
            <Text style={styles.managetxt}>My Notes Manager</Text>
          </View>
          <View>
              <TouchableOpacity style={styles.button} onPress={()=>router.push('/task')}>
                <Text style={styles.btntxt}>+</Text>
              </TouchableOpacity>
          </View>
        </View>
        {
          notes.length > 0 ?
          (
            notes.map((item,index)=>(
              <View style={styles.taskbox} key={index}>
                <View style={styles.headdesc}>
                  <Text style={styles.taskheadtxt}>{item.title}</Text>
                  <Text style={styles.taskdestxt}>{item.desc}</Text>
                </View> 
                <View>
                    <TouchableOpacity style={styles.buttondel} onPress={()=>handleDel({title:item.title,desc:item.desc})}>
                      <Text style={styles.deltxt}>Del</Text>
                    </TouchableOpacity>
                </View>
              </View>
            ))
          )
        :
        <View>
          <Text style={styles.notestxt}>No notes yet - start writing</Text>
        </View>
        }
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight :0,
  },
  managebtn:{
    marginTop:20,
    width:'90%',
    height:150,
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between'
  },
  managetxt:{
    fontSize:42,
    width:170,
    fontWeight:600,
    lineHeight:60,
  },
  button:{
    width:50,
    height:50,
    alignItems:'center',
    justifyContent:'center',
    borderRadius:50,
    backgroundColor:'#007BFF'
  },
  btntxt:{
    fontSize:40,
    color:'#fff',
  },
  notestxt:{
    fontSize:28,
    fontWeight:400
  },
  taskbox:{
    borderWidth:1,
    borderColor:'blue',
    width:'90%',
    marginVertical:20,
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    padding:20
  },
  headdesc:{
    flexDirection:'column',
    gap:20
  },
  taskheadtxt:{
    fontSize:32,
    fontWeight:600
  },
  taskdestxt:{
    fontSize:20,
    width:250
  },
  buttondel:{
    borderWidth:1,
    borderColor:'red',
    width:50,
    height:50,
    alignItems:'center',
    justifyContent:'center',
    borderRadius:50,
    backgroundColor:'#f8ac99ef'
  },
  deltxt:{
    fontSize:22,
    color:'#000',
    fontWeight:600
  }
})
