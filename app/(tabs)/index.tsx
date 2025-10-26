import React from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../../components/SearchBar';
import BrandItem from '../../components/BrandItem';
import ProductCard from '../../components/ProductCard';
import SmallProductCard from '../../components/SmallProductCard';

const brands = [
  { name: 'Apple', image: 'https://cdn-icons-png.flaticon.com/512/179/179309.png' },
  { name: 'Samsung', image: 'https://imgs.search.brave.com/OzFA2jt16TmZrAVoGCI9AijQyVgv8e12VkWzxob2dG4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3ZncmVwby5jb20v/c2hvdy8zMDMyNjUv/c2Ftc3VuZy1sb2dv/LnN2Zw' },
  { name: 'Nokia', image: 'https://imgs.search.brave.com/zyuV17FZ6-hUds_W2mMuFWa9bDVBjTG80sg9BPPd-Lo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG40/Lmljb25maW5kZXIu/Y29tL2RhdGEvaWNv/bnMvZmxhdC1icmFu/ZC1sb2dvLTIvNTEy/L25va2lhLTUxMi5w/bmc' },
  { name: 'Iqoo', image: 'https://imgs.search.brave.com/J1q8fubwnFpz6mQyiLRNZn9DvCwCcHf5_uLLy1CkgRI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc2lh/LWV4c3RhdGljLXZp/dm9mcy52aXZvLmNv/bS9QU2VlMmw1MHhv/aXJQSzd5L2FjdGl2/aXR5LzE2Nzg5NTA3/OTA0NzgvemlwL2lt/Zy9pcW9vLXJlbGVh/c2UtaW1nMS5qcGc' },
  { name: 'OnePlus', image: 'https://imgs.search.brave.com/TBE2x3ufXoYlWvjW3M5N3UmtldOjT--dtOnUx-CHQMI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdHls/ZXMucmVkZGl0bWVk/aWEuY29tL3Q1XzMw/cW5iL3N0eWxlcy9j/b21tdW5pdHlJY29u/XzZ0aHRtcDhtem1w/NDEucG5n' },
  { name: 'Realme', image: 'https://imgs.search.brave.com/0NrGWhTwSjQMSgALx1CHG08B-_YzDbohWnwzNotJK3o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jcnlz/dGFscG5nLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNS8w/NS9yZWFsbWUtbG9n/by5wbmc' },
];

const products = [
  { id: 1, name: 'iPhone 15 Pro', price: '$999', image: 'https://imgs.search.brave.com/dq613otzL3tVLgj4qRIGjhKi5ZjnTq9F5g6CKwNBCWc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pYm94/LmNvLmlkL19uZXh0/L2ltYWdlP3VybD1o/dHRwczovL2NkbnBy/by5lcmFzcGFjZS5j/b20vbWVkaWEvY2F0/YWxvZy9wcm9kdWN0/L2EvcC9hcHBsZV9p/cGhvbmVfMTVfcHJv/X21heF9uYXR1cmFs/X3RpdGFuaXVtXzFf/MV8yLmpwZyZ3PTM4/NDAmcT00NQ' },
  { id: 2, name: 'Galaxy S24', price: '$799', image: 'https://imgs.search.brave.com/aodPMfdNkyZnSaGcb9iuPBoS5T12qnbSjeoAM9eFEMw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuaGluZHVzdGFu/dGltZXMuY29tL3Rl/Y2gvaHRtb2JpbGU0/L1AzNzQzOC9oZXJv/aW1hZ2UvMTUwMjk0/LXYxMC1zYW1zdW5n/LWdhbGF4eS1zMjQt/dWx0cmEtbW9iaWxl/LXBob25lLWxhcmdl/LTEuanBn' },
  { id: 3, name: 'OnePlus 12', price: '$699', image: 'https://imgs.search.brave.com/otWNuqXLz483wB875AwSMeU4femYNRXwmizBdoEoNB4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y25ldC5jb20vYS9p/bWcvcmVzaXplLzVl/NjJhMjhmNWZlMWMz/ZWNkMDFmNjk2ZDMw/NjcyM2NiYzg5ZGUy/ODcvaHViLzIwMjQv/MDEvMjIvMzljZmFj/ZmYtMDM4MS00ZjQz/LTk4ZmUtYmJkMjA5/MDcwOWU3L29uZXBs/dXMtMTItMTJyLWNu/ZXQtbGFueG9uLXJl/dmlldy0yLmpwZz9h/dXRvPXdlYnAmd2lk/dGg9MTIwMA' },
  { id: 4, name: 'Nokia X30', price: '$499', image: 'https://imgs.search.brave.com/R9hXgjTFUFsw5jvYGyhPMQ7eooRRxl9-8YRoTDdVbwY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS1pay5jcm9tYS5j/b20vcHJvZC9odHRw/czovL21lZGlhLnRh/dGFjcm9tYS5jb20v/Q3JvbWElMjBBc3Nl/dHMvQ29tbXVuaWNh/dGlvbi9Nb2JpbGVz/L0ltYWdlcy8yNjg2/NDdfMF9yemRpZ3Qu/cG5n' },
];



const product = [
  { id: 1, name: 'iPhone 15 Pro', price: '$999', image: 'https://imgs.search.brave.com/dq613otzL3tVLgj4qRIGjhKi5ZjnTq9F5g6CKwNBCWc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pYm94/LmNvLmlkL19uZXh0/L2ltYWdlP3VybD1o/dHRwczovL2NkbnBy/by5lcmFzcGFjZS5j/b20vbWVkaWEvY2F0/YWxvZy9wcm9kdWN0/L2EvcC9hcHBsZV9p/cGhvbmVfMTVfcHJv/X21heF9uYXR1cmFs/X3RpdGFuaXVtXzFf/MV8yLmpwZyZ3PTM4/NDAmcT00NQ' },
  { id: 2, name: 'Galaxy S24', price: '$799', image: 'https://imgs.search.brave.com/aodPMfdNkyZnSaGcb9iuPBoS5T12qnbSjeoAM9eFEMw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuaGluZHVzdGFu/dGltZXMuY29tL3Rl/Y2gvaHRtb2JpbGU0/L1AzNzQzOC9oZXJv/aW1hZ2UvMTUwMjk0/LXYxMC1zYW1zdW5n/LWdhbGF4eS1zMjQt/dWx0cmEtbW9iaWxl/LXBob25lLWxhcmdl/LTEuanBn' },
  { id: 3, name: 'OnePlus 12', price: '$699', image: 'https://imgs.search.brave.com/otWNuqXLz483wB875AwSMeU4femYNRXwmizBdoEoNB4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y25ldC5jb20vYS9p/bWcvcmVzaXplLzVl/NjJhMjhmNWZlMWMz/ZWNkMDFmNjk2ZDMw/NjcyM2NiYzg5ZGUy/ODcvaHViLzIwMjQv/MDEvMjIvMzljZmFj/ZmYtMDM4MS00ZjQz/LTk4ZmUtYmJkMjA5/MDcwOWU3L29uZXBs/dXMtMTItMTJyLWNu/ZXQtbGFueG9uLXJl/dmlldy0yLmpwZz9h/dXRvPXdlYnAmd2lk/dGg9MTIwMA' },
  { id: 4, name: 'Nokia X30', price: '$499', image: 'https://imgs.search.brave.com/R9hXgjTFUFsw5jvYGyhPMQ7eooRRxl9-8YRoTDdVbwY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS1pay5jcm9tYS5j/b20vcHJvZC9odHRw/czovL21lZGlhLnRh/dGFjcm9tYS5jb20v/Q3JvbWElMjBBc3Nl/dHMvQ29tbXVuaWNh/dGlvbi9Nb2JpbGVz/L0ltYWdlcy8yNjg2/NDdfMF9yemRpZ3Qu/cG5n' },
  { id: 5, name: 'Nothing Phone 2', price: '$599', image: 'https://imgs.search.brave.com/uo1GD-mZe7RIzbaD4T-TNCa-QbbzJFkrSqcDNkh7qRw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/OTEtaW1nLmNvbS9n/YWxsZXJ5X2ltYWdl/c191cGxvYWRzLzUv/MS81MWIwMzFiNDE0/NmUxYTIzNzU1NjEz/N2FkZGJlZmJlMGZl/YWNlNmFjLmpwZz90/cg' },
  { id: 6, name: 'Realme 15 pro+', price: '$499', image: 'https://imgs.search.brave.com/wngEk-bYe0XSgPLCbFTaqhLE-VgMNvpGIx9ri4z6TII/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9lYS11/bmJveGVkLWFzc2V0/cy5jcm9tYS5jb20v/Y3JvbWF1bmJveGVk/LWFzLzIwMjUvMDgv/YmF0Y2hfMl9iYXRj/aF9EU0MwMDYwMC5q/cGc' },
];

const recommended = [
  { id: 1, name: 'Pixel 9 Pro', price: '$899', image: 'https://imgs.search.brave.com/0sHZilX-BHxa-X5YwXOhoF1DLo_9j0kkIsug3puRm_M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly92c3By/b2QudmlqYXlzYWxl/cy5jb20vbWVkaWEv/Y2F0YWxvZy9wcm9k/dWN0L2cvby9nb29n/bGUtcGl4ZWwtOS1w/cm8tcG9yY2VsYWlu/XzFfLmpwZz9vcHRp/bWl6ZT1tZWRpdW0m/Zml0PWJvdW5kcyZo/ZWlnaHQ9NTAwJndp/ZHRoPTUwMA' },
  { id: 2, name: 'Asus ROG 8', price: '$999', image: 'https://imgs.search.brave.com/G01w-U6G-O1gCivcB_VYn-jjHJwRfy6ZaR1JBcyq5UM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mZG4u/Z3NtYXJlbmEuY29t/L2ltZ3Jvb3QvcmV2/aWV3cy8yMC9hc3Vz/LXJvZy1waG9uZS0z/L2xpZmVzdHlsZS8t/MTAyNHcyL2dzbWFy/ZW5hXzAyMS5qcGc' },
  { id: 3, name: 'Moto Edge 50', price: '$499', image: 'https://imgs.search.brave.com/GDnD-4eyN34QQVWjvqXdQvnH4EWbWTVmopVfYvvunns/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tb2Jp/bGVraWR1a2Fhbi5p/bi9yZWZ1YmlzaGVk/LzAxNzI3Njg5Mjcz/LmpwZw' },
  { id: 4, name: 'Vivo X100', price: '$799', image: 'https://imgs.search.brave.com/u9MCZ_WLGHAiK_U1gaXfvJBZ8naIcT8YHM0r1ycv9yE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFwbWw3ODBCb0wu/anBn' },
   { id: 5, name: 'Galaxy S25', price: '$899', image: 'https://imgs.search.brave.com/eXt_iP5Yyf-VISKk3miCrzqq0ftdPlWst6xibxVLnHQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YW5kcm9pZGhlYWRs/aW5lcy5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjUvMDEv/U2Ftc3VuZy1HYWxh/eHktUzI1LVBsdXMt/b2ZmaWNpYWwtcmVu/ZGVyLTctMzU1eDM1/NS53ZWJw' },
  { id: 6, name: 'Nothing Phone 3', price: '$999', image: 'https://imgs.search.brave.com/e2_SZhpnRxrWVrxxawOOnTnRwlh5-SXFwtpItBJgJh4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NTF4SFVGcVB4OUwu/anBn' },
  { id: 7, name: 'Huawei Pura 70 Ultra', price: '$499', image: 'https://imgs.search.brave.com/CCSyrGZc2gfYo1aG-resZohdxZX9nyrjUOIhkWB3O9E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pMC53/cC5jb20vbWFya2Vs/bGlzcmV2aWV3cy5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MjQvMDUvMi1vcHRp/bWl6ZWQuanBnP3Jl/c2l6ZT03ODgsNDQz/JnNzbD0x' },
  { id: 8, name: 'Iphone 17 pro max', price: '$1099', image: 'https://imgs.search.brave.com/rQ7br87apa1ERZqRltSLGH2gY6t5-CumzvQtSoqbd1g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mZG4u/Z3NtYXJlbmEuY29t/L2ltZ3Jvb3QvcmV2/aWV3cy8yNS9hcHBs/ZS1pcGhvbmUtMTct/cHJvLW1heC9saWZl/c3R5bGUvLTEwMjR3/Mi9nc21hcmVuYV8w/MTcuanBn' },
];


const HomeScreen = () => {
  return (
    <ScrollView
      style={style.container}
      showsVerticalScrollIndicator={false}
    >
      <SearchBar />

      <View
        style={style.minContainer1}
      >
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text
          style={style.minContainer1Text}
        >
          Phones
        </Text>
        <Text
          style={style.minContainer1Text}
        >
          
        </Text>
      </View>

      <View style={style.minContainer2}>
        <Text
          style={style.minContainer2Text}
        >
          Brands
        </Text>

        <FlatList
          horizontal
          data={brands}
          keyExtractor={(item) => item.name}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => <BrandItem name={item.name} image={item.image} />}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        />
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        scrollEnabled={false}
        renderItem={({ item }) => <ProductCard item={item} />}
        contentContainerStyle={{ paddingHorizontal: 10, marginTop: 20 }}
      />

      <View style={style.minContainer3}>
        <Text
          style={style.minContainer3Text}
        >
          Others buy
        </Text>
        <FlatList
          horizontal
          data={product}
          keyExtractor={(item) => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => <SmallProductCard item={item} />}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        />
      </View>

      <View style={style.minContainer4}>
  <Text style={style.minContainer4Text}>Recommended for you</Text>

  <FlatList
    data={recommended}
    numColumns={2}
    keyExtractor={(item) => item.id.toString()}
    scrollEnabled={false}
    renderItem={({ item }) => <ProductCard item={item} />}
    contentContainerStyle={{ paddingHorizontal: 10 }}
  />
</View>         


    </ScrollView>
  );
}


export default HomeScreen;


const style = StyleSheet.create({
  container: {
          flex: 1, 
          backgroundColor: '#000' 
        },
  minContainer1: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 20,
          marginHorizontal: 16,
        },
  minContainer1Text: {
            color: '#fff',
            fontSize: 18,
            fontWeight: '600',
            marginLeft: 12,
          },
          minContainer2: {
               marginTop: 20 
          },
  minContainer2Text: {
            color: '#f1f5f9',
            marginLeft: 16,
            fontSize: 16,
            fontWeight: '600',
            marginBottom: 10,
          },
  minContainer3: {
             marginTop: 25
          },
  minContainer3Text: {
            color: '#f1f5f9',
            marginLeft: 16,
            fontSize: 16,
            fontWeight: '600',
            marginBottom: 10,
          },
          minContainer4: {
  marginTop: 25,
},
minContainer4Text: {
  color: '#f1f5f9',
  marginLeft: 16,
  fontSize: 16,
  fontWeight: '600',
  marginBottom: 10,
},

  
})
