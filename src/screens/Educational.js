import { 
  View, 
  Text, 
  SafeAreaView, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity, 
  TextInput ,
  ScrollView,
  Image
} from 'react-native';

import React from 'react';
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { RFPercentage } from "react-native-responsive-fontsize";

const Educational = () => {

  const navigation = useNavigation();   // <-- FIXED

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

        <Text style={styles.headerTitle}>Educational News</Text>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <Icon name="search-outline" size={22} color="#2D6EFF" />
        
        <TextInput
          placeholder="Search Courses"
          placeholderTextColor="#555"
          style={styles.input}
        />

        <TouchableOpacity>
          <Icon name="filter" size={22} color="#2D6EFF" />
        </TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Top Profile Section */}
        <View style={styles.profileRow}>
          <Image
            source={require("../assets/Image/Profile.png")}
            style={styles.profileImg}
          />

          <View>
            <Text style={styles.profileName}>Hr Manager</Text>
            <Text style={styles.profileDate}>15-sep-2025</Text>
            <Text style={styles.profileSource}>Sources</Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Feature Of Software Engineering</Text>

        {/* Description */}
        <Text style={styles.desc}>
          Join our team as a Software Engineering Intern and contribute to 
          cutting-edge projects in a dynamic environment.
        </Text>

        <Text style={styles.desc}>
          Join our team as a Software Engineering Intern and contribute to 
          cutting-edge projects in a dynamic environment.
        </Text>

        <Text style={styles.desc}>
          Join our team as a Software Engineering Intern and contribute to 
          cutting-edge projects in a dynamic environment.
        </Text>

        {/* Featured Image */}
        <Image
          source={require("../assets/Image/New.png")} 
          style={styles.featuredImage}
        />

        {/* Bottom Tab Bar */}
        <View style={styles.bottomBar}>
          <TouchableOpacity>
            <Icon name="heart" size={24} color="red" />
          </TouchableOpacity>

          <TouchableOpacity>
            <Icon name="chatbubble-ellipses-outline" size={24} color="#000" />
          </TouchableOpacity>

          <TouchableOpacity>
            <Icon name="share-social-outline" size={24} color="#000" />
          </TouchableOpacity>

          <TouchableOpacity>
            <Icon name="bookmark-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>

      </ScrollView>

    </SafeAreaView>
  );
};

export default Educational;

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
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: wp("5%"),
  },

  profileImg: {
    width: wp("14%"),
    height: wp("14%"),
    borderRadius: wp("7%"),
    marginRight: wp("3%"),
  },

  profileName: {
    fontSize: RFPercentage(2),
    fontWeight: "700",
    color: "#000",
  },

  profileDate: {
    fontSize: RFPercentage(1.7),
    color: "#555",
  },

  profileSource: {
    fontSize: RFPercentage(1.7),
    color: "#999",
  },

  title: {
    fontSize: RFPercentage(2.5),
    fontWeight: "700",
    color: "#000",
    paddingHorizontal: wp("5%"),
    marginBottom: hp("1%"),
  },

  desc: {
    fontSize: RFPercentage(1.9),
    color: "#444",
    lineHeight: 24,
    paddingHorizontal: wp("5%"),
    marginBottom: hp("1%"),
  },

  featuredImage: {
    width: wp("90%"),
    height: hp("25%"),
    alignSelf: "center",
    borderRadius: wp("3%"),
    marginVertical: hp("2%"),
    resizeMode: "cover",
  },

  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: wp("90%"),
    height: hp("7%"),
    backgroundColor: "#fff",
    borderRadius: wp("3%"),
    alignSelf: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: hp("2%"),
  },
  
});
