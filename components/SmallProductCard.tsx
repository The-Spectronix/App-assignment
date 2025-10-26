import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function SmallProductCard({ item }) {
  return (
    <TouchableOpacity
      style={style.container}
    >
      <Image
        source={{ uri: item.image }}
        style={style.image}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
}


const style = StyleSheet.create({
  container: {
        backgroundColor: '#1e293b',
        borderRadius: 10,
        width: 100,
        height: 120,
        marginRight: 10,
      },
  image: { 
       width: '100%', 
       height: '100%', 
       borderRadius: 10 
  },

})
