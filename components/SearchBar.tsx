import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

const SearchBar = () => {

  return (
    <View style={styles.container}>
      <View
        style={styles.minContainer}
      >
        <TouchableOpacity style={styles.search}>
          <EvilIcons name="search" size={26} color="#94a3b8" />
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Search a course"
          placeholderTextColor="#94a3b8"
        />
      </View>

      <TouchableOpacity style={styles.icon1}>
        <Ionicons name="options-outline" size={24} color="#94a3b8" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    margin: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  minContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 50,
    position: 'relative',
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingLeft: 32,
  },
  search: {
    position: 'absolute',
    left: 12,
  },
  icon1: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#1e293b',
    borderRadius: 10,
  },
});
