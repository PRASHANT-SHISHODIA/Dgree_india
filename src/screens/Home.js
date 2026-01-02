import { View, Text, ScrollView, StyleSheet, SafeAreaView, StatusBar, Image, TouchableOpacity, FlatList } from 'react-native';
import React, { useRef, useEffect, useState } from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { RFPercentage } from "react-native-responsive-fontsize";
import { useNavigation } from '@react-navigation/native';

const Home = () => {
  const navigation = useNavigation();
  const [index, setIndex] = React.useState(0);
  const listRef = useRef(null);
  const items = [
    { id: 1, title: 'Why Join Us', image: require('../assets/Image/college.png') },
    { id: 2, title: 'Why Join Us', image: require('../assets/Image/college.png') },
    { id: 3, title: 'Why Join Us', image: require('../assets/Image/college.png') },
    { id: 4, title: 'Why Join Us', image: require('../assets/Image/college.png') },
    { id: 5, title: 'Why Join Us', image: require('../assets/Image/college.png') },
  ];

  const Flag = [
    require('../assets/Image/india.png'),
    require('../assets/Image/Flag1.png'),
    require('../assets/Image/Flag2.png'),
    require('../assets/Image/Flag3.png'),
    require('../assets/Image/india.png'),
    require('../assets/Image/Flag1.png'),
    require('../assets/Image/Flag2.png'),
    require('../assets/Image/Flag3.png'),
    require('../assets/Image/india.png'),
    require('../assets/Image/Flag1.png'),
    require('../assets/Image/Flag2.png'),
    require('../assets/Image/Flag3.png'),
    require('../assets/Image/Flag2.png'),
    require('../assets/Image/Flag3.png'),
    require('../assets/Image/india.png'),
    require('../assets/Image/Flag1.png'),
    require('../assets/Image/Flag2.png'),
    require('../assets/Image/Flag3.png'),
  ];

  const testimonials = [
    {
      id: 1,
      name: "Title",
      subtitle: "Sub title",
      text: "Lorem ipsum dolor sit ametad consectetur.",
      image: require("../assets/Image/logo2.png"),
      bg: "#E8FDE7", // light green
    },
    {
      id: 2,
      name: "Title",
      subtitle: "Sub title",
      text: "Lorem ipsum dolor sit ametad consectetur.",
      image: require("../assets/Image/logo2.png"),
      bg: "#F6EFFF", // light purple
    }
  ];


  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = index + 1;

      if (nextIndex >= Flag.length) {
        nextIndex = 0;
      }

      setIndex(nextIndex);

      if (listRef.current) {
        listRef.current.scrollToIndex({ index: nextIndex, animated: true });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [index]);


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Header Section */}
        <View style={styles.mainView}>
          <Image
            source={require('../assets/Image/Rectangle.png')}
            style={styles.image}
            resizeMode="cover"
          />

          <View style={styles.Textview}>
            <View>
              <Text style={styles.text}>Degree India</Text>
              <Text style={styles.subText}>Crafting Success Through Guidance</Text>
            </View>
            <Image source={require('../assets/Image/logo.png')} style={styles.logo} />
          </View>

          <Text style={styles.sectionTitle}>Why Join Us</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {items.map(item => (
              <TouchableOpacity key={item.id} style={styles.iconCard}>
                <Image source={item.image} style={styles.iconImage} />
                <Text style={styles.iconText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* 2 Box Buttons */}
          <View style={styles.topRow}>
            <TouchableOpacity onPress={() => navigation.navigate('Course')} style={styles.box}>
              <Image source={require('../assets/Image/maki.png')} style={styles.boxImg} />
              <Text style={styles.boxText}>Courses</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Career')} style={styles.box}>
              <Image source={require('../assets/Image/bulb.png')} style={styles.boxImg} />
              <Text style={styles.boxText}>Career Counselling</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ---- Profile Card ---- */}
        <TouchableOpacity onPress={() => navigation.navigate('Admission')}>
          <View style={styles.profileWrapper}>

            {/* Profile Image */}
            <View style={styles.profileImageContainer}>
              <Image source={require('../assets/Image/Profile.png')} style={styles.profileImage} />
            </View>

            {/* Card */}
            <View style={styles.cardContainer}>
              <Text style={styles.cardTitle}>My Admission Desk</Text>

              {/* Row 1 */}
              <View style={styles.cardRow}>
                <View style={styles.col}>
                  <Text style={styles.label}>Course Joined</Text>
                  <Text style={styles.value}>Automation</Text>
                </View>

                <View style={styles.col}>
                  <Text style={styles.label}>Date Of Joining</Text>
                  <Text style={styles.value}>25/12/2025</Text>
                </View>
              </View>

              {/* Row 2 */}
              <View style={styles.cardRow}>
                <View style={styles.col}>
                  <Text style={styles.label}>Duration</Text>
                  <Text style={styles.value}>1 Year</Text>
                </View>

                <View style={styles.col}>
                  <Text style={styles.label}>Learning Mode</Text>
                  <Text style={styles.value}>Online</Text>
                </View>
              </View>

              {/* Row 3 */}
              <View style={styles.cardRow}>
                <View style={styles.col}>
                  <Text style={styles.label}>Session / Batch</Text>
                  <Text style={styles.value}>5</Text>
                </View>

                <View style={styles.col}>
                  <Text style={styles.label}>Affiliation</Text>
                  <Text style={styles.value}>Figma</Text>
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>
        <View style={styles.schoolcardWrapper} >
          <TouchableOpacity onPress={() => navigation.navigate("Educationalpartners")} style={styles.schoolcard}>
            <Image source={require('../assets/Image/image.png')} style={styles.boxImg} />
            <Text style={styles.boxText}>Educational Partners</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("ExpertTips")} style={styles.schoolcard2}>
            <Image source={require('../assets/Image/video.png')} style={styles.boxImg} />
            <Text style={styles.boxText}>Expert Tips</Text>
          </TouchableOpacity>

        </View>
        <View style={styles.schoolcardWrapper} >
          <TouchableOpacity onPress={() => navigation.navigate("Educational")} style={styles.schoolcard}>
            <Image source={require('../assets/Image/news.png')} style={styles.boxImg} />
            <Text style={styles.boxText}>Educational News</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.schoolcard2}>
            <Image source={require('../assets/Image/job.png')} style={styles.boxImg} />
            <Text style={styles.boxText}>Internships & job</Text>
          </TouchableOpacity>

        </View>
        <View style={styles.FlatListView}>
        <Text style={styles.Abrod}>Study Abroad</Text>
      
          <FlatList
            ref={listRef}
            data={Flag}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <Image source={item} style={styles.flag} />
            )}
          />
          </View>
        
        {/* -------------------- Testimonials Slider -------------------- */}
        <View style={styles.containerTes}>
      <Text style={styles.heading}>Testimonials</Text>

      <FlatList
        horizontal
        data={testimonials}
        showsHorizontalScrollIndicator={false}
        style={{width: '100%'}}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: item.bg }]}>
            <Image source={item.image} style={styles.avatar} />

            <View style={{ marginLeft: 10 }}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>

            <Text style={styles.desc}>{item.text}</Text>
          </View>
        )}
      />
    </View>

      </ScrollView>
    </SafeAreaView>
  )
}

export default Home;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingBottom: 30 },

  mainView: { marginTop: hp("2%"), alignItems: "center" },

  image: {
    width: wp("95%"),
    height: hp("25%"),
    borderRadius: wp("3%"),
  },

  Textview: {
    marginTop: hp("-24%"),
    flexDirection: "row",
    width: wp("85%"),
    // justifyContent: "space-between",
    right: wp("-2%"),
    alignItems: "center",
    justifyContent: 'center',
    // marginLeft:wp("5%")
  },

  text: {
    fontSize: RFPercentage(2.5), fontWeight: "600", textAlign: 'center', left: wp("5%")
  },
  subText: { fontSize: RFPercentage(1.5), marginTop: hp("0.5%"), left: wp("4%") },
  logo: { width: wp("12%"), height: wp("12%"), resizeMode: "contain", left: wp("10%") },

  // sectionTitle: {
  //   marginTop: hp("8%"),
  //   fontSize: RFPercentage(2),
  //   fontWeight: "500",
  // },

  horizontalScroll: { marginTop: hp("2%") },

  iconCard: { alignItems: "center", marginRight: wp("2%") },
  iconImage: { width: wp("8%"), height: wp("8%") },
  iconText: { fontSize: RFPercentage(1.4), marginTop: hp("0.5%") },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: wp("90%"),
    marginTop: hp("5%"),
  },

  box: {
    width: wp("42%"),
    backgroundColor: "#f8f8f8",
    padding: hp("2.5%"),
    borderRadius: wp("3%"),
    alignItems: "center",
  },

  boxImg: { width: wp("20%"), height: wp("20%"), resizeMode: "contain" },
  boxText: { marginTop: hp("2%"), fontSize: RFPercentage(1.6), fontWeight: "600" },

  /** Profile Card Section **/
  profileWrapper: {
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("7%"),
    alignItems: "center",
  },

  profileImageContainer: {
    width: wp("22%"),
    height: wp("22%"),
    borderRadius: wp("50%"),
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    position: "absolute",
    top: hp("-5%"),
    borderWidth: 2,
    borderColor: "#fff",
    zIndex: 10,
  },

  profileImage: {
    width: wp("18%"),
    height: wp("18%"),
    borderRadius: wp("50%"),
    resizeMode: "cover",
  },

  cardContainer: {
    width: "100%",
    backgroundColor: "#E6F9FA",
    paddingTop: hp("8%"),
    paddingBottom: hp("3%"),
    paddingHorizontal: wp("5%"),
    borderRadius: wp("3%"),
    alignItems: "center",
  },

  cardTitle: {
    fontSize: RFPercentage(2.5),
    fontWeight: "600",
    marginBottom: hp("2%"),
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: hp("2%"),
  },

  col: { width: "48%" },

  label: { fontSize: RFPercentage(1.6), color: "#444", fontWeight: "500" },
  value: { fontSize: RFPercentage(2), fontWeight: "600" },
  schoolcardWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: wp("90%"),
    marginTop: hp("2%"),
    alignContent: 'center',
    alignSelf: 'center'
  },
  schoolcard: {
    width: wp("42%"),
    height: hp("20%"),
    backgroundColor: "#f8f8f8",
    padding: hp("2.5%"),
    borderRadius: wp("3%"),
    alignItems: "center",

  },
  schoolcard2: {
    width: wp("42%"),
    backgroundColor: "#f8f8f8",
    padding: hp("2.5%"),
    borderRadius: wp("3%"),
    alignItems: "center",

  },
  sectionTitle: {
    marginTop: hp("5%"),
    fontSize: RFPercentage(2),
    fontWeight: "500",
    textAlign: 'center',

  },
  flag: {
    width: wp("18%"),
    height: wp("10%"),
    marginRight: wp("4%"),
    borderRadius: 5,
  },
  Abrod: {
    marginTop: hp("3%"),
    fontSize: RFPercentage(2),
    fontWeight: "500",
    textAlign: 'center',
  },
  FlatListView: {
    marginTop: hp("2%"),
    marginBottom: hp("3%"),
    alignContent: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    flex:1,
  },
   containerTes: {
    marginTop: 20,
    alignItems: "center",
    flex:1,
   marginBottom: hp("10%"),
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
  },

  card: {
    width: 180,
    padding: 15,
    borderRadius: 15,
    marginRight: 15,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignSelf: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    fontSize: 12,
    color: "#444",
    marginBottom: 10,
  },

  desc: {
    textAlign: "center",
    fontSize: 13,
    color: "#555",
    marginTop: 5,
  },



});
