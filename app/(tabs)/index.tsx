

import React, { useState, useEffect } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { MaterialIcons, FontAwesome, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { globalStyles } from './styles';

const HEATH_RIDE = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [trucks, setTrucks] = useState<any[]>([]);
  const [filteredTrucks, setFilteredTrucks] = useState<any[]>([]);

  const mockTrucks = [
    {
      id: '1',
      name: 'John Moyo',
      experience: '8 years',
      license: 'DL-2015-876543',
      truckImage: 'https://images.unsplash.com/photo-1485575301924-6891ef935dcd?w=900&auto=format&fit=crop&q=60',
      truckSize: '15 tons',
      location: 'Harare CBD',
      phone: '+263 772 123 456',
      pricePerKm: '$0.80',
    },
    {
      id: '2',
      name: 'Peter Ndlovu',
      experience: '12 years',
      license: 'DL-2010-543210',
      truckImage: 'https://images.unsplash.com/photo-1530427425868-037e7819fb3b?w=900&auto=format&fit=crop&q=60',
      truckSize: '25 tons',
      location: 'Bulawayo Industrial',
      phone: '+263 712 987 654',
      pricePerKm: '$1.20',
    },
    {
      id: '3',
      name: 'Robert Chirima',
      experience: '5 years',
      license: 'DL-2018-112233',
      truckImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&auto=format&fit=crop&q=60',
      truckSize: '10 tons',
      location: 'Harare CBD',
      phone: '+263 778 456 789',
      pricePerKm: '$0.60',
    },
    {
      id: '4',
      name: 'Samuel Kandeya',
      experience: '15 years',
      license: 'DL-2008-998877',
      truckImage: 'https://images.unsplash.com/photo-1578696871607-c970865615e8?w=900&auto=format&fit=crop&q=60',
      truckSize: '20 tons',
      location: 'Mutare',
      phone: '+263 773 321 654',
      pricePerKm: '$1.00',
    },
  ];

  useEffect(() => {
    const loadDrivers = async () => {
      try {
        const storedDrivers = await AsyncStorage.getItem('drivers');
        const registeredDrivers = storedDrivers ? JSON.parse(storedDrivers) : [];
        const allDrivers = [...mockTrucks, ...registeredDrivers];
        setTrucks(allDrivers);
        setFilteredTrucks(allDrivers);
      } catch (error) {
        console.error('Error loading drivers:', error);
        setTrucks(mockTrucks);
        setFilteredTrucks(mockTrucks);
      } finally {
        setLoading(false);
      }
    };

    loadDrivers();
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredTrucks(trucks);
    } else {
      const filtered = trucks.filter(truck =>
        truck.location.toLowerCase().includes(query.toLowerCase()) ||
        truck.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredTrucks(filtered);
    }
  };

  if (loading) {
    return (
      <View style={globalStyles.loaderContainer}>
        <Image
          source={{ uri: 'https://dy2kscqdnkkvmsjl.public.blob.vercel-storage.com/ChatGPT%20Image%20Oct%2020%2C%202025%2C%2012_39_29%20PM-yTOTWwcCeXds8ZvS0foZYrXEFNsDZh.png' }}
          style={{ width: 120, height: 120 }}
        />
        <Text style={globalStyles.loadingText}>HEATH RIDE</Text>
        <Text>Loading trucks...</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      {/* Header */}
      <View style={globalStyles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image
            source={{ uri: 'https://dy2kscqdnkkvmsjl.public.blob.vercel-storage.com/ChatGPT%20Image%20Oct%2020%2C%202025%2C%2012_39_29%20PM-yTOTWwcCeXds8ZvS0foZYrXEFNsDZh.png' }}
            style={{ width: 40, height: 40 }}
          />
          <Text style={globalStyles.headerText}>HEATH RIDE</Text>
        </View>
      </View>

      {/* Search */}
      <View style={globalStyles.searchBarContainer}>
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', borderRadius: 50, paddingHorizontal: 12, paddingVertical: 8 }}>
          <MaterialIcons name="search" size={20} color="gray" />
          <TextInput
            placeholder="Search by location..."
            value={searchQuery}
            onChangeText={handleSearch}
            style={globalStyles.searchInput}
          />
        </View>
      </View>

      {/* Truck List */}
      <FlatList
        style={{ paddingHorizontal: 12 }}
        data={filteredTrucks}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <MaterialIcons name="local-shipping" size={64} color="gray" />
            <Text style={{ marginTop: 12, color: 'gray' }}>No trucks found for "{searchQuery}"</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={globalStyles.truckCard}>
            <View style={{ flexDirection: 'row' }}>
              <Image source={{ uri: item.truckImage }} style={globalStyles.truckImage} />
              <View style={globalStyles.truckInfo}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={globalStyles.truckName}>{item.name}</Text>
                  <Text style={globalStyles.truckPrice}>{item.pricePerKm}/km</Text>
                </View>

                {/* Truck Details with Icons */}
                <View style={globalStyles.truckDetailRow}>
                  <Ionicons name="calendar-outline" size={14} color="gray" />
                  <Text style={globalStyles.truckDetailText}>{item.experience}</Text>
                </View>
                <View style={globalStyles.truckDetailRow}>
                  <MaterialIcons name="local-shipping" size={14} color="gray" />
                  <Text style={globalStyles.truckDetailText}>{item.truckSize}</Text>
                </View>
                <View style={globalStyles.truckDetailRow}>
                  <Ionicons name="location-outline" size={14} color="gray" />
                  <Text style={globalStyles.truckDetailText}>{item.location}</Text>
                </View>
                <View style={globalStyles.truckDetailRow}>
                  <MaterialIcons name="confirmation-number" size={14} color="gray" />
                  <Text style={globalStyles.truckDetailText}>{item.license}</Text>
                </View>

                {/* Buttons Row: Call + Chat */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
                  <TouchableOpacity style={[globalStyles.actionButton, { backgroundColor: '#0E3998' }]}>
                    <FontAwesome name="phone" size={16} color="white" />
                    <Text style={globalStyles.actionButtonText}>Call Driver</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={[globalStyles.actionButton, { backgroundColor: '#FF8C00' }]}>
                    <Ionicons name="chatbubbles-outline" size={16} color="white" />
                    <Text style={globalStyles.actionButtonText}>Chat Driver</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}
      />

      {/* Register CTA */}
      <TouchableOpacity style={globalStyles.registerButton} onPress={() => router.push('/screens/DriverRegistrationScreen')}>
        <Text style={globalStyles.registerButtonText}>
          <FontAwesome name="user" size={16} color="white" /> Register as Driver
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default HEATH_RIDE;
