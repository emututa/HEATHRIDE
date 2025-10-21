

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { globalStyles } from "../(tabs)/styles";


import { Ionicons, FontAwesome, MaterialIcons } from "@expo/vector-icons";

export default function DriverRegistrationScreen() {
  const [name, setName] = useState("");
  const [experience, setExperience] = useState("");
  const [license, setLicense] = useState("");
  const [truckSize, setTruckSize] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [pricePerKm, setPricePerKm] = useState("");
  const [lorryImage, setLorryImage] = useState<string | null>(null);

  // Pick image from gallery
  const pickImage = async () => {
    // Request permission
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permission Required", "Please allow access to your gallery.");
      return;
    }

    // Launch image picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setLorryImage(result.assets[0].uri);
    }
  };

  const handleRegister = async () => {
    if (
      !name ||
      !experience ||
      !license ||
      !truckSize ||
      !location ||
      !phone ||
      !pricePerKm ||
      !lorryImage
    ) {
      Alert.alert("Missing Info", "Please fill in all fields before registering.");
      return;
    }

    if (!phone.startsWith("+2637")) {
      Alert.alert("Invalid Number", "Please use a valid EcoCash-registered number.");
      return;
    }

    try {
      const newDriver = {
        id: Date.now().toString(),
        name,
        experience,
        license,
        truckSize,
        location,
        phone,
        pricePerKm,
        truckImage: lorryImage,
      };

      const existingDrivers = await AsyncStorage.getItem('drivers');
      const drivers = existingDrivers ? JSON.parse(existingDrivers) : [];
      drivers.push(newDriver);
      await AsyncStorage.setItem('drivers', JSON.stringify(drivers));

      Alert.alert(
        "Success ✅",
        `Driver ${name} registered successfully!\nWe will verify your details soon.`
      );

      // Clear form
      setName("");
      setExperience("");
      setLicense("");
      setTruckSize("");
      setLocation("");
      setPhone("");
      setPricePerKm("");
      setLorryImage(null);
    } catch (error) {
      Alert.alert("Error", "Failed to save driver data. Please try again.");
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#f7f8fa" }}>
      <View style={{ padding: 20 }}>
        {/* Title */}
        <Text
          style={[
            globalStyles.headerText,
            { color: "#0E3998", fontSize: 22, textAlign: "center", marginBottom: 20 },
          ]}
        >
          Driver Registration
        </Text>

        {/* Name */}
        <TextInput
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          style={globalStyles.input}
        />

        {/* Years of Experience */}
        <TextInput
          placeholder="Years of Experience"
          keyboardType="numeric"
          value={experience}
          onChangeText={setExperience}
          style={globalStyles.input}
        />

        {/* License */}
        <TextInput
          placeholder="Driver’s License Number"
          value={license}
          onChangeText={setLicense}
          style={globalStyles.input}
        />

        {/* Truck Size */}
        <TextInput
          placeholder="Truck Size (e.g., 15 tons)"
          value={truckSize}
          onChangeText={setTruckSize}
          style={globalStyles.input}
        />

        {/* Based Location */}
        <TextInput
          placeholder="Based Location"
          value={location}
          onChangeText={setLocation}
          style={globalStyles.input}
        />

        {/* Phone (EcoCash validation) */}
        <View style={globalStyles.inputRow}>
          <FontAwesome name="phone" size={16} color="#0E3998" style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Phone Number (+263...)"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={{ flex: 1 }}
          />
        </View>
        <Text style={{ fontSize: 12, color: "gray", marginBottom: 8 }}>
          * Must be an EcoCash registered number
        </Text>

        {/* Price per km */}
        <TextInput
          placeholder="Price per Kilometer (e.g., $0.80)"
          value={pricePerKm}
          onChangeText={setPricePerKm}
          keyboardType="decimal-pad"
          style={globalStyles.input}
        />

        {/* Upload Truck Image */}
        <TouchableOpacity style={globalStyles.imageUpload} onPress={pickImage}>
          {lorryImage ? (
            <Image
              source={{ uri: lorryImage }}
              style={{ width: "100%", height: 180, borderRadius: 10 }}
            />
          ) : (
            <View style={{ alignItems: "center" }}>
              <MaterialIcons name="add-a-photo" size={40} color="#0E3998" />
              <Text style={{ color: "#0E3998", marginTop: 8 }}>Upload Truck Photo</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Register Button */}
        <TouchableOpacity onPress={handleRegister} style={globalStyles.registerButton}>
          <Ionicons name="checkmark-circle-outline" size={18} color="white" />
          <Text style={globalStyles.registerButtonText}> Register Driver</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
