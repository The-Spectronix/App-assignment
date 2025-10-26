import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ item }) {
  return (
    <TouchableOpacity
      style={style.container}
    >
      <Image
        source={{ uri: item.image }}
        style={style.image}
        resizeMode="cover"
      />
      <Text
        style={style.text1}
      >
        {item.name}
      </Text>
      <Text style={style.text2}>{item.price}</Text>
    </TouchableOpacity>
  );
}


const style = StyleSheet.create({
    container: {
        backgroundColor: '#1e293b',
        borderRadius: 12,
        padding: 10,
        flex: 1,
        margin: 6,
      },
    image: { 
        width: '100%', 
        height: 120, 
        borderRadius: 10      
    },
    text1: {
          color: '#f1f5f9',
          fontWeight: '600',
          marginTop: 8,
          fontSize: 14,
        },
    text2: {
        color: '#94a3b8', 
        fontSize: 12
    }    
})
