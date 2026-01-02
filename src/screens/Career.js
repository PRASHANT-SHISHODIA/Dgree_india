import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const data = [
  {
    id: 1,
    name: "Title",
    subtitle: "Sub title",
    image: "https://cdn-icons-png.flaticon.com/512/147/147144.png",
    desc: "asdjfhjksdafhjksafhkjfjdhdkdsfkjhasfhkfhfsahfhkfhfksjh fksdahfskdahfkhfksdfhf",
  },
  {
    id: 2,
    name: "Title",
    subtitle: "Sub title",
    image: "https://cdn-icons-png.flaticon.com/512/146/146035.png",
    desc: "asdjfhjksdafhjksafhkjfjdhdkdsfkjhasfhkfhfsahfhkfhfksjh fksdahfskdahfkhfksdfhf",
  },
];

const Career = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* HEADER IMAGE + TITLE */}
        <View>
          <Image
            source={require("../assets/Image/Goal.png")}
            style={styles.headerImage}
          />

          {/* Header Top Bar */}
          <View style={styles.headerBar}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={26} color="#000" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Set My Goal</Text>
          </View>
        </View>

        {/* Steps */}
        <Text style={styles.sectionTitle}>Steps Of Setting Your Goal</Text>

        <View style={styles.stepRow}>
          <Text style={styles.stepText}>Define Your Goal</Text>
          <Text style={styles.stepText}>| Explore Career Option</Text>
          <Text style={styles.stepText}>| Evaluate Yourself</Text>
        </View>

        {/* Counselor Section */}
        <Text style={styles.sectionTitle}>
          Talk To Career Counselor & Set Your Goal
        </Text>

        <View style={styles.actionContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate('BookYour')}
            style={styles.actionButton}>
            <Text style={styles.actionText}>Book Your Session</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionText}>Call For Assistance</Text>
          </TouchableOpacity>
        </View>

        {/* Explore Options */}
        <Text style={styles.sectionTitle}>Talk To Career Counselor & Set Your Goal</Text>

        <View style={styles.iconGrid}>
          {[
            { name: 'search', label: 'Search' },
            { name: 'emoji-objects', label: 'By Skills' },
            { name: 'location-on', label: 'By State' },
            { name: 'business', label: 'By Sector' },
            { name: 'psychology', label: 'By Interest' },
            { name: 'work', label: 'By Profession' },
          ].map((item, index) => (
            <View key={index} style={styles.iconCard}>
              <Icon name={item.name} size={28} color="#000" />
              <Text style={styles.iconLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Testimonials */}
        <Text style={styles.heading}>Testimonials</Text>

        <View style={styles.cardContainer}>
          {data.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.avatar} />
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
              <Text style={styles.desc}>{item.desc}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default Career;

/* ===============================
    FIXED & IMPROVED STYLES
================================= */
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  headerImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    marginTop: StatusBar.currentHeight || 0,
  },

  headerBar: {
    position: 'absolute',
    top: 15,
    left: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginLeft: 10,
    alignContent:'center',
    left: width / 4,
  },

  sectionTitle: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 12,
    color: '#000',
  },

  stepRow: {
    flexDirection: 'row',
    backgroundColor: '#000',
    borderRadius: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    paddingVertical: 8,
    width: '90%',
  },

  stepText: {
    color: '#fff',
    paddingHorizontal: 6,
    fontSize: 12,
  },

  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
  },

  actionButton: {
    backgroundColor: '#000',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 18,
    width: '40%',
    alignItems: 'center',
    height: 50,
    justifyContent: 'center',
  },

  actionText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },

  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 40,
  },

  iconCard: {
    width: '30%',
    backgroundColor: '#f3f3f3',
    borderRadius: 15,
    paddingVertical: 14,
    alignItems: 'center',
    marginVertical: 8,
  },

  iconLabel: {
    marginTop: 5,
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },

  heading: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginVertical: 15,
  },

  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    flexWrap: 'wrap',
    marginBottom: 30,
  },

  card: {
    width: '42%',
    backgroundColor: '#fff',
    borderRadius: 15,
    borderWidth: 1.2,
    borderColor: '#000',
    padding: 12,
    alignItems: 'center',
    marginVertical: 10,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 8,
  },

  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000',
  },

  subtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },

  desc: {
    fontSize: 11,
    color: '#333',
    textAlign: 'center',
  },
  backButton: {
    padding: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 20,
  },
});
