import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { mixEmployeeWithPosition } from "../services/empService"

export default function Body() {
  const [employees, SetEmployees] = React.useState([])
  React.useEffect(() => {
    loadEmployees()
  }, [])
  async function loadEmployees() {
    const data = await mixEmployeeWithPosition()
    SetEmployees(data)
  }
  return (
    <View style={styles.container}>
      <Text style={styles.containerText}>Backend szerver elérése</Text>
      <FlatList
        data={employees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.row}>ID: {item.id}</Text>
            <Text style={styles.row}>Név: {item.name}</Text>
            <Text style={styles.row}>Város: {item.city}</Text>
            <Text style={styles.row}>Fizetés: {item.salary} lightcoin</Text>
            <Text style={styles.row}>Pozíció: {item.position}</Text>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  containerText: {

  },
  item:{
    padding: 10, 
    borderBottomWidth: 1,
    backgroundColor:"purple",
    margin:10,
    borderRadius:10,
    boxShadow:"10px 10px 10px white",
  },
  row:{
    fontSize:20,
    color:"white",
    fontWeight:"bold",
    textDecorationLine:"underline",
    alignItems:"stretch"
  },
})