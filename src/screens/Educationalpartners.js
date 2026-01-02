import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  SafeAreaView, 
  StatusBar, 
  FlatList, 
  Image 
} from "react-native";

import React from "react";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { RFPercentage } from "react-native-responsive-fontsize";

const Educationalpartners = () => {
  const navigation = useNavigation();


  const Collegedata = [
    { id: 1, name: "University Name", location: "USA", image: require("../assets/Image/Educational.png") },
    { id: 2, name: "University Name", location: "USA", image: require("../assets/Image/Educational2.png") },
    { id: 3, name: "University Name", location: "USA", image: require("../assets/Image/Educational.png") },
    { id: 4, name: "University Name", location: "USA", image: require("../assets/Image/Educational2.png") },
     { id: 5, name: "University Name", location: "USA", image: require("../assets/Image/Educational.png") },
    { id: 6, name: "University Name", location: "USA", image: require("../assets/Image/Educational2.png") },
    { id: 7, name: "University Name", location: "USA", image: require("../assets/Image/Educational.png") },
    { id: 8, name: "University Name", location: "USA", image: require("../assets/Image/Educational2.png") },
  ];

   const handlePress = (item) => {
    navigation.navigate('RML', { data: item });
   };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backBtn} 
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Educational Partners</Text>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <Icon name="search-outline" size={22} color="#2D6EFF" />

        <TextInput
          placeholder="Search Colleges"
          placeholderTextColor="#555"
          style={styles.input}
        />

        <TouchableOpacity>
          <Icon name="filter" size={22} color="#2D6EFF" />
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <FlatList
        data={Collegedata}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ padding: wp("4%") }}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePress(item)} style={styles.card}>
            
            {/* University Image */}
            <Image source={item.image} style={styles.image} />

            {/* White Circle */}
            <View style={styles.whiteCircle} />

            {/* Red A Badge */}
            

            {/* University Name */}
            <Text style={styles.uniName}>{item.name}</Text>

          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default Educationalpartners;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: wp("4%"),
    marginTop: hp("2%"),
  },

  backBtn: {
    width: wp("10%"),
    height: wp("10%"),
    borderRadius: wp("10%"),
    backgroundColor: "#2D6EFF",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: RFPercentage(2.4),
    fontWeight: "700",
    color: "#000",
    marginLeft: wp("4%"),
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: wp("90%"),
    height: hp("6%"),
    backgroundColor: "#EEF2FF",
    borderRadius: wp("3%"),
    alignSelf: "center",
    paddingHorizontal: wp("3%"),
    marginTop: hp("2%"),
    justifyContent: "space-between",
  },

  input: {
    flex: 1,
    fontSize: RFPercentage(2),
    marginHorizontal: wp("2%"),
    color: "#000",
  },

  card: {
    width: wp("44%"),
    marginBottom: hp("3%"),
    alignItems: "center",
  },

  image: {
    width: wp("40%"),
    height: hp("17%"),
    borderRadius: wp("3%"),
  },

  whiteCircle: {
    width: wp("12%"),
    height: wp("12%"),
    borderRadius: wp("6%"),
    backgroundColor: "#FFF",
    position: "absolute",
    top: hp("1%"),
    right: wp("3%"),
  },

  redBadge: {
    width: wp("8%"),
    height: wp("8%"),
    borderRadius: wp("4%"),
    backgroundColor: "#FF4B4B",
    position: "absolute",
    top: hp("7%"),
    right: wp("5%"),
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  redBadgeText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: RFPercentage(1.9),
  },

  uniName: {
    marginTop: hp("1%"),
    fontSize: RFPercentage(2),
    fontWeight: "600",
    color: "#000",
  },
});
