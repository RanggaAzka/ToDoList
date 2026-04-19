import { ChevronRight, Globe, Palette, Shield, User } from 'lucide-react-native';
import React from 'react';
import { Image, Platform, SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';

export default function Pengaturan() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f2f5f8' }}>
      {/* Agar status bar (jam/baterai) terlihat jelas */}
      <StatusBar barStyle="dark-content" />
      
      <ScrollView 
        contentContainerStyle={{ 
          paddingHorizontal: 25, 
          paddingTop: Platform.OS === 'android' ? 40 : 20, // Tambahan jarak atas
          paddingBottom: 40 
        }}
      >
        
        {/* Header Section */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{ color: '#1e40af', fontWeight: 'bold', fontSize: 11, letterSpacing: 1.2, marginBottom: 8 }}>
            PERSONALIZE WORKSPACE
          </Text>
          <Text style={{ fontSize: 34, fontWeight: '800', color: '#111827', marginBottom: 15 }}>
            Settings
          </Text>
          <Text style={{ fontSize: 14, color: '#6b7280', lineHeight: 22 }}>
            Refine your creative environment. Manage your identity, visual preferences, and localized experience within the digital atelier.
          </Text>
        </View>

        {/* Section: Akun */}
        <View style={{ backgroundColor: '#ffffff', borderRadius: 24, padding: 20, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
            <View style={{ backgroundColor: '#eff6ff', padding: 12, borderRadius: 12 }}>
              <User color="#2563eb" size={24} />
            </View>
            <View style={{ marginLeft: 15 }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>Akun</Text>
              <Text style={{ fontSize: 12, color: '#9ca3af' }}>Manage your profile and subscription status</Text>
            </View>
          </View>
          
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f9fafb', padding: 18, borderRadius: 16, marginBottom: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <User size={18} color="#4b5563" />
              <Text style={{ marginLeft: 12, fontWeight: '600', color: '#374151' }}>Informasi Profil</Text>
            </View>
            <ChevronRight size={18} color="#d1d5db" />
          </TouchableOpacity>

          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f9fafb', padding: 18, borderRadius: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Shield size={18} color="#4b5563" />
              <Text style={{ marginLeft: 12, fontWeight: '600', color: '#374151' }}>Keamanan</Text>
            </View>
            <ChevronRight size={18} color="#d1d5db" />
          </TouchableOpacity>
        </View>

        {/* Section: Tampilan */}
        <View style={{ backgroundColor: '#ffffff', borderRadius: 24, padding: 20, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
            <View style={{ backgroundColor: '#eff6ff', padding: 12, borderRadius: 12 }}>
              <Palette color="#2563eb" size={24} />
            </View>
            <View style={{ marginLeft: 15 }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>Tampilan</Text>
              <Text style={{ fontSize: 12, color: '#9ca3af' }}>Customize themes and typography</Text>
            </View>
          </View>

          <TouchableOpacity style={{ backgroundColor: '#1d4ed8', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 20, marginBottom: 20 }}>
            <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 15 }}>Buka Galeri Tema</Text>
            <ChevronRight size={16} color="#ffffff" style={{ marginLeft: 8 }} />
          </TouchableOpacity>

          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?q=80&w=500&auto=format&fit=crop' }} 
            style={{ width: '100%', height: 150, borderRadius: 18 }}
          />
        </View>

        {/* Section: Bahasa */}
        <View style={{ backgroundColor: '#f9fafb', borderRadius: 24, padding: 20, marginBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#f3f4f6' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ backgroundColor: '#ebf5ff', padding: 12, borderRadius: 50, marginRight: 15 }}>
              <Globe size={22} color="#3b82f6" />
            </View>
            <View>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827' }}>Bahasa</Text>
              <Text style={{ fontSize: 13, color: '#6b7280' }}>Indonesia (ID)</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Text style={{ color: '#2563eb', fontWeight: 'bold' }}>Ubah</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}