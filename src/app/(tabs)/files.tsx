import { View, Text , StyleSheet } from "react-native";

export default function FilesScreen() {
  return (
     <View style={styles.container}>
       <Text style={styles.title}>Files</Text>
     </View>
   );
 }
 
 const styles = StyleSheet.create({
   container: {
     flex: 1,
     alignItems: "center",
     justifyContent: "center",
     backgroundColor: "#FFFFFF",
   },
   title: {
     fontSize: 24,
     fontWeight: "bold",
     color: "#0F172A",
   },
 });