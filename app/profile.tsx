import { useRouter } from 'expo-router';
import {
  Bell,
  ChevronRight,
  LogOut,
  Moon,
  Pencil,
  ShieldCheck,
  User
} from 'lucide-react-native';
import type { ComponentType } from 'react';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const router = useRouter();

  const [isDarkMode, setIsDarkMode] = useState(false);
  type MenuItemProps = {
    icon: ComponentType<any>;
    title: string;
    showArrow?: boolean;
    isLast?: boolean;
    onPress?: () => void;
  };
  // Helper untuk item menu agar kode tidak terlalu panjang
  const MenuItem = ({
    icon: Icon,
    title,
    showArrow = true,
    isLast = false,
    onPress
  }: MenuItemProps) => (
    <View>
      <TouchableOpacity
        onPress={onPress}
        style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 15 }}
      >
        <View style={{
          width: 40, height: 40, borderRadius: 12, backgroundColor: '#EFF6FF',
          justifyContent: 'center', alignItems: 'center'
        }}>
          <Icon size={20} color="#2563EB" />
        </View>

        <Text style={{ flex: 1, marginLeft: 16, fontSize: 15, fontWeight: '600', color: '#1E293B' }}>
          {title}
        </Text>

        {showArrow && <ChevronRight size={18} color="#94A3B8" />}
      </TouchableOpacity>

      {!isLast && <View style={{ height: 1, backgroundColor: '#F1F5F9', marginLeft: 56 }} />}
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FB' }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* PROFILE HEADER */}
        <View style={{ alignItems: 'center', paddingVertical: 30 }}>
          <View style={{ position: 'relative', marginBottom: 20 }}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/150?u=1' }}
              style={{ width: 120, height: 120, borderRadius: 60, borderWidth: 4, borderColor: '#FFF' }}
            />
            <TouchableOpacity style={{
              position: 'absolute', bottom: 5, right: 5, backgroundColor: '#2563EB',
              width: 32, height: 32, borderRadius: 16, justifyContent: 'center',
              alignItems: 'center', borderWidth: 3, borderColor: '#F8F9FB'
            }}>
              <Pencil size={12} color="#FFF" fill="#FFF" />
            </TouchableOpacity>
          </View>

          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1E293B' }}>Alex Rivera</Text>
          <Text style={{ fontSize: 14, color: '#64748B', marginTop: 4 }}>alex.rivera@smartnote.ai</Text>

          <View style={{ backgroundColor: '#DBEAFE', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, marginTop: 15 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#2563EB', letterSpacing: 0.5 }}>PREMIUM MEMBER</Text>
          </View>
        </View>

        {/* AKUN & PREFERENSI SECTION */}
        <View style={{ paddingHorizontal: 20, marginTop: 10 }}>
          <Text style={{ fontSize: 10, fontWeight: '800', color: '#94A3B8', letterSpacing: 1.5, marginBottom: 12, marginLeft: 5 }}>
            AKUN & PREFERENSI
          </Text>
          <View style={{
            backgroundColor: '#FFF', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 8,
            shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2
          }}>
            <MenuItem
              icon={User}
              title="Edit Profil"
              onPress={() => router.push('/editprofil')}
            />

            <MenuItem icon={ShieldCheck} title="Keamanan" onPress={() => router.push('/keamanan')} />
            <MenuItem icon={Bell} title="Notifikasi" isLast={true} onPress={undefined} />
          </View>
        </View>

        {/* TEMA TOGGLE SECTION */}
        <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
          <View style={{
            backgroundColor: '#FFF', borderRadius: 24, padding: 16, flexDirection: 'row', alignItems: 'center',
            shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2
          }}>
            <View style={{
              width: 40, height: 40, borderRadius: 12, backgroundColor: '#EFF6FF',
              justifyContent: 'center', alignItems: 'center'
            }}>
              <Moon size={20} color="#2563EB" />
            </View>
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: '#1E293B' }}>Tema (Gelap/Terang)</Text>
              <Text style={{ fontSize: 12, color: '#94A3B8' }}>
                {isDarkMode ? 'Mode Gelap Aktif' : 'Mode Terang Aktif'}
              </Text>
            </View>
            <Switch
              trackColor={{ false: '#E2E8F0', true: '#818CF8' }}
              thumbColor={isDarkMode ? '#FFF' : '#f4f3f4'}
              onValueChange={() => setIsDarkMode(!isDarkMode)}
              value={isDarkMode}
            />
          </View>
        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity style={{
          marginHorizontal: 20, marginTop: 40, backgroundColor: '#FEE2E2',
          height: 60, borderRadius: 20, flexDirection: 'row',
          justifyContent: 'center', alignItems: 'center'
        }} >
          <LogOut size={20} color="#EF4444" style={{ marginRight: 10 }} />
          <Text style={{ color: '#EF4444', fontWeight: 'bold', fontSize: 16 }}>Keluar</Text>
        </TouchableOpacity>

        {/* FOOTER */}
        <View style={{ alignItems: 'center', marginTop: 40, paddingBottom: 40 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#94A3B8' }}>To Do List</Text>
          <Text style={{ fontSize: 10, color: '#CBD5E1', marginTop: 5, letterSpacing: 1 }}>VERSION 2.4.0 (2024)</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}