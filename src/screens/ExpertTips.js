import { 
  View, 
  Text, 
  SafeAreaView, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity, 
  TextInput, 
  FlatList, 
  Image 
} from 'react-native';

import React from 'react';
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from '@react-navigation/native';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { RFPercentage } from "react-native-responsive-fontsize";

const ExpertTips = () => {
  const navigation = useNavigation();

  const data = [
    {
      id: 1,
      title: "Topic Name",
      person: "Person name",
      designation: "Designation",
      image: require("../assets/Image/Video1.png"),
    },
    {
      id: 2,
      title: "Topic Name",
      person: "Person name",
      designation: "Designation",
      image: require("../assets/Image/Video2.png"),
    },
    {
      id: 3,
      title: "Topic Name",
      person: "Person name",
      designation: "Designation",
      image: require("../assets/Image/Video3.png"),
    },
    {
      id: 4,
      title: "Topic Name",
      person: "Person name",
      designation: "Designation",
      image: require("../assets/Image/Video4.png"),
    },
  ];

  return (
    <SafeAreaView style={styles.Container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Expert Tips</Text>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <Icon name="search-outline" size={22} color="#2D6EFF" />

        <TextInput
          placeholder="Search Videos"
          placeholderTextColor="#555"
          style={styles.input}
        />

        <TouchableOpacity>
          <Icon name="filter" size={22} color="#2D6EFF" />
        </TouchableOpacity>
      </View>

      {/* CARD LIST */}
      <FlatList
        numColumns={2}
        data={data}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={{ justifyContent: "space-evenly" }}
        contentContainerStyle={{ paddingBottom: hp("3%"), marginTop: hp("2%") }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            
            {/* IMAGE */}
            <Image source={item.image} style={styles.cardImage} />

            {/* WHITE CIRCLE LOGO */}
            <View style={styles.circleLogo} />

            {/* TEXT BLOCK */}
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.person}>{item.person}</Text>
            <Text style={styles.designation}>{item.designation}</Text>
          </TouchableOpacity>
        )}
      />

    </SafeAreaView>
  );
};

export default ExpertTips;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: "#fff"
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: wp("4%"),
    marginTop: hp("2.5%"),
    marginBottom: hp("1%"),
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
    width: wp("40%"),
    marginBottom: hp("3%"),
  },

  cardImage: {
    width: "100%",
    height: hp("18%"),
    borderRadius: wp("3%"),
  },

  circleLogo: {
    width: wp("12%"),
    height: wp("12%"),
    borderRadius: wp("6%"),
    backgroundColor: "#FFF",
    position: "absolute",
    top: hp("1%"),
    right: wp("2%"),
    borderWidth: 2,
    borderColor: "#E0E0E0",
  },

  title: {
    marginTop: hp("1%"),
    fontSize: RFPercentage(2),
    fontWeight: "700",
    color: "#000",
  },

  person: {
    fontSize: RFPercentage(1.7),
    color: "#555",
    marginTop: hp("0.5%"),
  },

  designation: {
    fontSize: RFPercentage(1.6),
    color: "#777",
  },
});
