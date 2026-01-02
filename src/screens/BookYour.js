import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import CustomPicker from "../screens/CustomPicker"; // ✅ your custom picker

const BookYour = () => {
  const navigation = useNavigation();

  // States
  const [month, setMonth] = useState("Select Month");
  const [year, setYear] = useState("Select Year");
  const [slot, setSlot] = useState("Book Your Slot");
  const [language, setLanguage] = useState("Select Language");

  // Picker Control
  const [showPicker, setShowPicker] = useState(false);
  const [pickerTitle, setPickerTitle] = useState("");
  const [pickerData, setPickerData] = useState([]);
  const [pickerSetter, setPickerSetter] = useState(() => {});

  // Lists
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const years = Array.from({ length: 20 }, (_, i) => `${2020 + i}`);

  const slots = ["Morning", "Afternoon", "Evening", "Night"];

  const languages = ["English", "Hindi", "Tamil", "Telugu", "Marathi", "Gujarati"];

  // Function to open picker
  const openPicker = (title, list, setter) => {
    setPickerTitle(title);
    setPickerData(list);
    setPickerSetter(() => setter);
    setShowPicker(true);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={26} color="#000" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Book Your Session</Text>
        </View>

        {/* Start Date */}
        <Text style={styles.label}>Start Date</Text>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openPicker("Select Month", months, setMonth)}
          >
            <Text style={styles.dropdownText}>{month}</Text>
            <Icon name="arrow-drop-down" size={26} color="#000" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openPicker("Select Year", years, setYear)}
          >
            <Text style={styles.dropdownText}>{year}</Text>
            <Icon name="arrow-drop-down" size={26} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Slot */}
        <Text style={styles.label}>Book Slot</Text>

        <TouchableOpacity
          style={styles.fullDropdown}
          onPress={() => openPicker("Select Slot", slots, setSlot)}
        >
          <Text style={styles.dropdownText}>{slot}</Text>
          <Icon name="arrow-drop-down" size={26} color="#000" />
        </TouchableOpacity>

        {/* Language */}
        <Text style={styles.label}>Select Language</Text>

        <TouchableOpacity
          style={styles.fullDropdown}
          onPress={() => openPicker("Select Language", languages, setLanguage)}
        >
          <Text style={styles.dropdownText}>{language}</Text>
          <Icon name="arrow-drop-down" size={26} color="#000" />
        </TouchableOpacity>

        {/* Rules */}
        <Text style={[styles.label, { marginTop: 15 }]}>Rules And Regulations</Text>

        <View style={styles.rulesList}>
          {["Rule 1", "Rule 2", "Rule 3", "Rule 4"].map((r, i) => (
            <Text key={i} style={styles.ruleText}>
              {i + 1}. {r}
            </Text>
          ))}
        </View>

        {/* Submit */}
        <TouchableOpacity style={styles.submitButton}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Custom Picker */}
      <CustomPicker
        visible={showPicker}
        title={pickerTitle}
        data={pickerData}
        onClose={() => setShowPicker(false)}
        selectedValue={null}
        onSelect={(value) => {
          pickerSetter(value);
          setShowPicker(false);
        }}
      />
    </SafeAreaView>
  );
};

export default BookYour;
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
    marginLeft: 12,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
    marginBottom: 8,
    marginTop: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  dropdown: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#d0d0d0",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#fafafa",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  fullDropdown: {
    borderWidth: 1,
    borderColor: "#d0d0d0",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#fafafa",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  dropdownText: {
    fontSize: 14,
    color: "#333",
  },

  rulesList: {
    marginBottom: 20,
  },

  ruleText: {
    fontSize: 14,
    color: "#444",
    marginVertical: 4,
  },

  submitButton: {
    backgroundColor: "#000",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 50,
  },

  submitText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
});
