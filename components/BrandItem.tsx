import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function BrandItem({ name, image }) {
  return (
    <TouchableOpacity style={style.content}>
      <View
        style={style.container}
      >
        <Image source={{ uri: image }} style={style.image} />
      </View>
      <Text style={style.text}>{name}</Text>
    </TouchableOpacity>
  );
}

const style = StyleSheet.create({
  content: {
    alignItems: 'center', 
      marginRight: 16 
  },
  container: {
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: '#1e293b',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 5,
        },
  image: {
          width: 35, 
          height: 35
    },
  text: { 
          color: '#cbd5e1', 
          fontSize: 12
    },

})
