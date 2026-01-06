import { useState } from "react"
import { View,Text, Button,StyleSheet,TextInput } from "react-native"

export default function Khiw(){

    const [area, setArea] =useState(0)
    const [he, sethe] =useState(0)
    const [te, sette] =useState(0)
    const [ke, setke] =useState(0)

    function rectangleCal(){
        var result = he+te+ke
        setArea(result)
    }
    

    return(
        <View style={styles.box}>
            <Text style={styles.textTitle}>คำนวนพื้นที่</Text>
            {/* <Button title="ไปหน้า 2"/>*/}

            <Text>ด้าน1 คือ {he}</Text>
            <Text>ด้าน2 คือ {te}</Text>
            <Text>ด้าน3 คือ {ke}</Text>
            <Text>พื้นที่สี่เหลี่ยม คือ {area}</Text>

            <TextInput style={styles.textInput} 
            placeholder="กรอกด้าน1" 
            placeholderTextColor="gray"
            value={he.toString()}
            onChangeText={(w) =>  sethe(Number(w))}
            />

            <TextInput style={styles.textInput} 
            placeholder="กรอกด้าน2" 
            placeholderTextColor="gray"
            value={te.toString()}
            onChangeText={(l) =>  sette(Number(l))}
            /> 

            <TextInput style={styles.textInput} 
            placeholder="กรอกด้าน3" 
            placeholderTextColor="gray"
            value={ke.toString()}
            onChangeText={(l) =>  setke(Number(l))}
            /> 
        
            <Button title="คำนวน" onPress={() => rectangleCal()}/>
        </View>
    )

}

const styles = StyleSheet.create({
    box:{
        flex: 1,
        backgroundColor: "lightgreen",
        justifyContent: "center",
        alignItems: "center",
        gap:20
    },
    textTitle:{
        fontSize:22,
        fontWeight:"700",
        color:"white"
    },
    textInput:{
        borderWidth:1,
        borderColor:"white",
        width:"80%",
        borderRadius:20
    }
})