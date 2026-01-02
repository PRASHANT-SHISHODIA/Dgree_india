import React from "react";
import { View, Text, SafeAreaView, StatusBar, StyleSheet, TouchableOpacity, Image } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { RFPercentage } from "react-native-responsive-fontsize";

const AdmissionScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      {/* ---------- Header ---------- */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Admission Desk</Text>
      </View>

      {/* ---------- Admission Card ---------- */}
      <View style={styles.cardWrapper}>

        <View style={styles.topBox} />

        {/* Info Rows */}
        <View style={styles.detailsWrapper}>

          {/* Row 1 */}
          <View style={styles.row}>
            <View style={styles.item}>
              <Icon name="document-text-outline" size={20} color="#000" />
              <View>
                <Text style={styles.label}>Enrolment No.</Text>
                <Text style={styles.value}>212515</Text>
              </View>
            </View>

            <View style={styles.item}>
              <Icon name="cash-outline" size={20} color="#000" />
              <View>
                <Text style={styles.label}>Total Fees</Text>
                <Text style={styles.value}>326222</Text>
              </View>
            </View>
          </View>

          {/* Row 2 */}
          <View style={styles.row}>
            <View style={styles.item}>
              <Icon name="school-outline" size={20} color="#000" />
              <View>
                <Text style={styles.label}>College / University</Text>
                <Text style={styles.value}>RML</Text>
              </View>
            </View>

            <View style={styles.item}>
              <Icon name="card-outline" size={20} color="#000" />
              <View>
                <Text style={styles.label}>Paid Fees</Text>
                <Text style={styles.value}>256600</Text>
              </View>
            </View>
          </View>

          {/* Row 3 */}
          <View style={styles.row}>
            <View style={styles.item}>
              <Icon name="time-outline" size={20} color="#000" />
              <View>
                <Text style={styles.label}>Course Coordinator</Text>
                <Text style={styles.value}>Full Time</Text>
              </View>
            </View>

            <View style={styles.item}>
              <Icon name="book-outline" size={20} color="#000" />
              <View>
                <Text style={styles.label}>Syllabus</Text>
                <Text style={styles.value}>Hindi</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Badge */}
        {/* <View style={styles.badge}>
          <Text style={styles.badgeText}>A</Text>
        </View> */}

        {/* Bottom arrow */}
        <TouchableOpacity style={styles.bottomArrow}>
          <Icon name="chevron-down-outline" size={30} color="black" />
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
};

export default AdmissionScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  /* -------- Header -------- */
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    gap: 50,
    marginTop: hp("0.9%"),
  },

  backBtn: {
    width: wp("10%"),
    height: wp("10%"),
    backgroundColor: "#2D6EFF",
    borderRadius: wp("10%"),
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: RFPercentage(2.5),
    fontWeight: "700",
  },

  /* -------- Card -------- */
  cardWrapper: {
    width: wp("90%"),
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: wp("3%"),
    marginTop: hp("4%"),
    backgroundColor: "#fff",
    paddingBottom: hp("2%"),
  },

  topBox: {
    height: hp("20%"),
    borderTopLeftRadius: wp("3%"),
    borderTopRightRadius: wp("3%"),
  },

  detailsWrapper: {
    paddingHorizontal: wp("4%"),
    paddingTop: hp("1%"),
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: hp("2%"),
    marginRight: wp("5%"),
    justifyContent: "space-between",
    paddingVertical: hp("2%"),
    borderBottomColor: "#eaeaea",
    borderBottomWidth: 1,
  },

  item: {
    width: wp("40%"),
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  label: {
    fontSize: RFPercentage(1.6),
    color: "#444",
  },

  value: {
    fontSize: RFPercentage(2),
    fontWeight: "600",
  },

  badge: {
    width: wp("11%"),
    height: wp("11%"),
    borderRadius: wp("11%"),
    backgroundColor: "#FF6A00",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    right: wp("5%"),
    top: hp("17%"),
    elevation: 8,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: RFPercentage(2.5),
  },

  bottomArrow: {
    alignSelf: "center",
    marginTop: hp("2%"),
  },
});
