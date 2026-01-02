import { 
  View, 
  Text, 
  SafeAreaView, 
  StatusBar, 
  TouchableOpacity, 
  StyleSheet, 
  Image,
  ScrollView
} from "react-native";

import React from "react";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { RFPercentage } from "react-native-responsive-fontsize";

const RML = () => {
  const navigation = useNavigation();

  const items = [
    { id: 1, title: "Location", subtitle: "212515", icon: "location-outline" },
    { id: 2, title: "EST", subtitle: "1996", icon: "calendar-outline" },
    { id: 3, title: "Affiliation", subtitle: "RML", icon: "business-outline" },
    { id: 4, title: "Faculties", subtitle: "256600", icon: "people-outline" },
    { id: 5, title: "Students Strength", subtitle: "Full Time", icon: "people-circle-outline" },
    { id: 6, title: "Hostel facilities", subtitle: "Hindi", icon: "home-outline" },
    { id: 7, title: "Transport Facilities", subtitle: "212515", icon: "bus-outline" },
    { id: 8, title: "Achievements", subtitle: "1996", icon: "trophy-outline" },
    { id: 9, title: "Website Link", subtitle: "RML", icon: "globe-outline" },
    { id: 10, title: "Social Media Link", subtitle: "256600", icon: "share-social-outline" },
    { id: 11, title: "Tie Up With us", subtitle: "Full Time", icon: "hand-left-outline" },
    { id: 12, title: "T&C", subtitle: "Hindi", icon: "document-text-outline" },
    { id: 13, title: "Banking Details", subtitle: "212515", icon: "card-outline" },
    { id: 14, title: "Persecutors", subtitle: "1996", icon: "shield-outline" },
    { id: 15, title: "Courses Offer", subtitle: "RML", icon: "book-outline" },
    { id: 16, title: "Admission Link", subtitle: "256600", icon: "enter-outline" },
  ];

  // Create rows (two items per row)
  const rows = [];
  for (let i = 0; i < items.length; i += 2) {
    rows.push([items[i], items[i + 1]]);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      {/* TOP IMAGE */}
      <Image
        source={require("../assets/Image/Educational.png")}
        style={styles.imageStyle}
      />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>RML College</Text>
      </View>

      {/* LOGO */}
      <View style={styles.logoContainer}>
        <Image 
          source={require("../assets/Image/logo.png")} 
          style={styles.logoImg} 
        />
      </View>

      {/* INFO BOX */}
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          {rows.map((pair, idx) => (
            <View 
              key={idx} 
              style={[styles.row, idx !== rows.length - 1 && styles.rowDivider]}
            >
              {/* LEFT CELL */}
              <TouchableOpacity style={styles.cell} activeOpacity={0.7}>
                <View style={styles.iconWrap}>
                  <Icon name={pair[0].icon} size={20} color="#222" />
                </View>
                <View style={styles.textWrap}>
                  <Text style={styles.title}>{pair[0].title}</Text>
                  <Text style={styles.subtitle}>{pair[0].subtitle}</Text>
                </View>
              </TouchableOpacity>

              {/* RIGHT CELL */}
              {pair[1] ? (
                <TouchableOpacity style={styles.cell} activeOpacity={0.7}>
                  <View style={styles.iconWrap}>
                    <Icon name={pair[1].icon} size={20} color="#222" />
                  </View>
                  <View style={styles.textWrap}>
                    <Text style={styles.title}>{pair[1].title}</Text>
                    <Text style={styles.subtitle}>{pair[1].subtitle}</Text>
                  </View>
                </TouchableOpacity>
              ) : (
                <View style={[styles.cell, { opacity: 0 }]} />
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RML;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  imageStyle: {
    width: wp("100%"),
    height: hp("28%"),
    resizeMode: "cover",
  },

  header: {
    position: "absolute",
    top: hp("4%"),
    left: wp("4%"),
    flexDirection: "row",
    alignItems: "center",
  },

  backBtn: {
    width: wp("10%"),
    height: wp("10%"),
    borderRadius: wp("5%"),
    backgroundColor: "#2D6EFF",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: RFPercentage(2.5),
    fontWeight: "700",
    color: "#fff",
    marginLeft: wp("4%"),
  },

  logoContainer: {
    alignItems: "center",
    // marginTop: hp("-5%"),
    marginTop: hp("2%"),
  },

  logoImg: {
    width: wp("28%"),
    height: wp("28%"),
    resizeMode: "contain",
    borderRadius: wp("14%"),
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
  },

  scroll: { paddingVertical: hp("3%"), alignItems: "center" },

  card: {
    width: wp("92%"),
    borderRadius: wp("3%"),
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  row: {
    flexDirection: "row",
    paddingVertical: hp("2.2%"),
    paddingHorizontal: wp("4%"),
    alignItems: "center",
    justifyContent: "space-between",
  },

  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  cell: {
    width: "48%",
    flexDirection: "row",
    alignItems: "center",
  },

  iconWrap: {
    width: wp("9%"),
    height: wp("9%"),
    borderRadius: wp("4.5%"),
    borderWidth: 1,
    borderColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginRight: wp("3%"),
  },

  textWrap: {
    flex: 1,
  },

  title: {
    fontSize: RFPercentage(1.9),
    color: "#111",
    fontWeight: "600",
  },

  subtitle: {
    fontSize: RFPercentage(1.5),
    color: "#666",
    marginTop: hp("0.4%"),
  },
});
