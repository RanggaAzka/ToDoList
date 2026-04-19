import { ChevronRight, History, Key, Laptop, Lock, LogOut, Mail, ShieldCheck, Smartphone, Tablet } from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, SafeAreaView, ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function PusatKeamanan() {
  const [is2FA, setIs2FA] = useState(true);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f7fa' }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 25, paddingTop: Platform.OS === 'android' ? 40 : 20, paddingBottom: 50 }}>
        
        {/* Header */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{ fontSize: 32, fontWeight: '800', color: '#1a202c', marginBottom: 10 }}>
            Pusat{"\n"}Keamanan
          </Text>
          <Text style={{ fontSize: 14, color: '#718096', lineHeight: 20, width: '80%' }}>
            Lindungi catatan dan ide kreatif Anda dengan protokol keamanan tingkat lanjut.
          </Text>
        </View>

        {/* Card: Ubah Kata Sandi */}
        <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 16 }}>
          <View style={{ backgroundColor: '#e0eaff', width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 15 }}>
            <Key size={20} color="#2b6cb0" />
          </View>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#1a202c', marginBottom: 6 }}>Ubah Kata Sandi</Text>
          <Text style={{ fontSize: 12, color: '#718096', lineHeight: 18, marginBottom: 15 }}>
            Terakhir diperbarui 3 bulan yang lalu. Gunakan kombinasi simbol dan angka untuk keamanan maksimal.
          </Text>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: '#2b6cb0', fontWeight: '700', fontSize: 13 }}>Perbarui Sekarang</Text>
            <ChevronRight size={14} color="#2b6cb0" style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>

        {/* Card: 2FA */}
        <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 }}>
            <View style={{ backgroundColor: '#e0eaff', width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' }}>
              <ShieldCheck size={20} color="#2b6cb0" />
            </View>
            <Switch 
              value={is2FA} 
              onValueChange={setIs2FA}
              trackColor={{ false: "#cbd5e0", true: "#2b6cb0" }}
            />
          </View>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#1a202c', marginBottom: 6 }}>Otentikasi Dua Faktor (2FA)</Text>
          <Text style={{ fontSize: 12, color: '#718096', lineHeight: 18, marginBottom: 15 }}>
            Tambahkan lapisan keamanan ekstra pada akun Anda dengan kode verifikasi dari perangkat seluler.
          </Text>
          <View style={{ backgroundColor: '#f7fafc', padding: 12, borderRadius: 12, flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#48bb78', marginRight: 10 }} />
            <Text style={{ fontSize: 11, fontWeight: '700', color: '#4a5568', textTransform: 'uppercase' }}>Aktif: Google Authenticator</Text>
          </View>
        </View>

        {/* Card: Perangkat Terhubung */}
        <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#1a202c' }}>Perangkat Terhubung</Text>
              <Text style={{ fontSize: 12, color: '#718096', marginTop: 4 }}>Kelola perangkat yang memiliki akses ke akun SmartNote Anda.</Text>
            </View>
            <TouchableOpacity>
              <Text style={{ color: '#e53e3e', fontSize: 11, fontWeight: '700', textAlign: 'right' }}>Keluar{"\n"}dari{"\n"}Semua{"\n"}Sesi</Text>
            </TouchableOpacity>
          </View>

          {/* Device List Items */}
          {[
            { name: 'MacBook Pro 14"', loc: 'Jakarta, Indonesia • Safari di macOS Sonoma', icon: <Laptop size={20} color="#4a5568"/>, active: true },
            { name: 'iPhone 15 Pro', loc: 'Bandung, Indonesia • SmartNote App v2.4.1', icon: <Smartphone size={20} color="#4a5568"/>, active: false },
            { name: 'iPad Pro 12.9"', loc: 'Jakarta, Indonesia • SmartNote App v2.4.1', icon: <Tablet size={20} color="#4a5568"/>, active: false },
          ].map((device, idx) => (
            <View key={idx} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
              <View style={{ backgroundColor: '#f7fafc', padding: 12, borderRadius: 12, marginRight: 15 }}>
                {device.icon}
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 15, fontWeight: '700', color: '#1a202c' }}>{device.name}</Text>
                  {device.active && (
                    <View style={{ backgroundColor: '#ebf4ff', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, marginLeft: 8 }}>
                      <Text style={{ fontSize: 9, color: '#2b6cb0', fontWeight: '800' }}>SESI INI</Text>
                    </View>
                  )}
                </View>
                <Text style={{ fontSize: 11, color: '#a0aec0', marginTop: 2 }}>{device.loc}</Text>
              </View>
              <TouchableOpacity>
                <LogOut size={18} color="#cbd5e0" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Small Action Cards */}
        {[
          { title: 'Log Aktivitas', sub: 'Lihat riwayat login dan perubahan keamanan akun Anda.', label: 'LIHAT LOG', icon: <History size={18} color="#4a5568"/> },
          { title: 'Enkripsi Data', sub: 'Aktifkan enkripsi end-to-end untuk catatan sensitif Anda.', label: 'KONFIGURASI', icon: <Lock size={18} color="#4a5568"/> },
          { title: 'Notifikasi Login', sub: 'Dapatkan peringatan instan jika ada akses mencurigakan.', label: 'ATUR NOTIFIKASI', icon: <Mail size={18} color="#4a5568"/> }
        ].map((item, idx) => (
          <View key={idx} style={{ backgroundColor: '#edf2f7', borderRadius: 20, padding: 18, marginBottom: 12 }}>
             <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                {item.icon}
                <Text style={{ fontSize: 15, fontWeight: '700', color: '#1a202c', marginLeft: 10 }}>{item.title}</Text>
             </View>
             <Text style={{ fontSize: 12, color: '#718096', marginBottom: 12 }}>{item.sub}</Text>
             <TouchableOpacity>
               <Text style={{ fontSize: 11, fontWeight: '800', color: '#2b6cb0' }}>{item.label}</Text>
             </TouchableOpacity>
          </View>
        ))}

        {/* Help Section */}
        <View style={{ alignItems: 'center', marginTop: 40 }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#4a5568' }}>Butuh Bantuan?</Text>
          <Text style={{ fontSize: 12, color: '#a0aec0', textAlign: 'center', marginTop: 5, marginBottom: 20 }}>
            Hubungi tim dukungan kami jika Anda menemukan aktivitas yang tidak sah.
          </Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TouchableOpacity style={{ backgroundColor: '#e2e8f0', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 50 }}>
              <Text style={{ fontWeight: '700', color: '#4a5568', fontSize: 13 }}>Pusat Bantuan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ backgroundColor: '#0056b3', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 50 }}>
              <Text style={{ fontWeight: '700', color: '#fff', fontSize: 13 }}>Kontak Support</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}