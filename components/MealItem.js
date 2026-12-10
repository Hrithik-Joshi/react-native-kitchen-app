import { View, Text, Pressable, Image, StyleSheet } from "react-native";

export default function MealIteam({
  title,
  imageUrl,
  affordibility,
  complexity,
  duration,
}) {
  return (
    <View>
      <Pressable>
        <View>
          <Image source={{ uri: imageUrl }} style={StyleSheet.image} />
          <Text style={StyleSheet.title}>{title}</Text>
        </View>
        <View>
          <Text>{duration}</Text>
          <Text>{complexity}</Text>
          <Text>{affordibility}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
    image:{
        width:'100%',
        height:200
    },
    title:{
        fontWeight:'bold',
        textAlign:'center',
        fontSize: 18
    }
})