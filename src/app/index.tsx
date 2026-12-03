import { Text, View, StyleSheet } from "react-native";
import Settings from "./settings";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>PaperFLow</Text>
      
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
