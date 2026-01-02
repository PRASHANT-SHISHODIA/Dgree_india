import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image
} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { RFPercentage } from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const Course = () => {

  const navigation = useNavigation();

  const courseData = [
    { id: 1, title: 'Animation', image: require('../assets/Image/Book1.png'), bg: '#E4FFE5' },
    { id: 2, title: 'Architecture', image: require('../assets/Image/Book2.png'), bg: '#FFE6F6' },
    { id: 3, title: 'Aviation', image: require('../assets/Image/Book3.png'), bg: '#E1F3FF' },
    { id: 4, title: 'BA MA', image: require('../assets/Image/Book4.png'), bg: '#FFF2D9' },
    { id: 5, title: 'B.Com M.Com', image: require('../assets/Image/Book5.png'), bg: '#EDE5FF' },
    { id: 6, title: 'BSC MSC', image: require('../assets/Image/Book6.png'), bg: '#F2E5FF' },
    { id: 7, title: 'BBA MBA', image: require('../assets/Image/Book7.png'), bg: '#DFFFE0' },
    { id: 8, title: 'Engineering', image: require('../assets/Image/Book8.png'), bg: '#FFE4F4' },
    { id: 9, title: 'Fashion Designing', image: require('../assets/Image/Book9.png'), bg: '#ECE6FF' },
    { id: 10, title: 'Hotel Management', image: require('../assets/Image/Book10.png'), bg: '#FFECD4' },
    { id: 11, title: 'IT & Computer', image: require('../assets/Image/Book11.png'), bg: '#E1F1FF' },
    { id: 12, title: 'Journalism', image: require('../assets/Image/Book12.png'), bg: '#FFE6F8' },
    { id: 13, title: 'Law', image: require('../assets/Image/Book13.png'), bg: '#E4FFE5' },
    { id: 14, title: 'Nursing', image: require('../assets/Image/Book14.png'), bg: '#FFE6EB' },
    { id: 15, title: 'Paramedical', image: require('../assets/Image/Book15.png'), bg: '#E2FFED' },
    { id: 16, title: 'Pharmacy', image: require('../assets/Image/Book16.png'), bg: '#FFEFD6' },
    { id: 17, title: 'Interior Designer', image: require('../assets/Image/Book17.png'), bg: '#E0EBFF' },
  ];

  const handleCoursePress = (course) => {
    if (course.title === 'Animation') {
      navigation.navigate('Animation');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Courses</Text>
      </View>

      {/* Search Bar */}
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


      {/* Scroll + Grid */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.courseListView}>
          {courseData.map(item => (
            <TouchableOpacity    
            key={item.id} style={[styles.courseCard, { backgroundColor: item.bg }]} onPress={() => handleCoursePress(item)}>
              <Image source={item.image} style={styles.courseImage} />
              <Text style={styles.courseTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

    </SafeAreaView>
  );
};

export default Course;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: wp("5%"),
    gap: wp("5%"),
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
    fontSize: RFPercentage(2.5),
    fontWeight: "700",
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
  },

  courseListView: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: wp("5%"),
    paddingVertical: hp("2%"),
  },

  courseCard: {
    width: wp("25%"),
    height: hp("13%"),
    borderRadius: wp("3%"),
    justifyContent: "center",
    alignItems: "center",
    marginBottom: hp("2%"),
    elevation: 3,
  },

  courseImage: {
    width: wp("12%"),
    height: wp("12%"),
    resizeMode: "contain",
  },

  courseTitle: {
    marginTop: hp("1%"),
    fontSize: RFPercentage(1.6),
    fontWeight: "600",
    textAlign: "center",
  },
});
