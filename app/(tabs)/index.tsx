
import CardToday from '@/components/CardToday';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { router, useFocusEffect } from 'expo-router';
import { AlertCircle, Calendar, Plus, Settings } from "lucide-react-native";
import React, { useCallback, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function KineticFlowToday() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = async () => {
    setError(null);
    try {
      const savedData = await AsyncStorage.getItem('todo');
      if (savedData) {
        const parsedData = JSON.parse(savedData);

        // 2. PERBAIKAN: Filter lebih ketat agar data tanpa judul/null tidak dirender
        const validTasks = parsedData.filter((t: any) =>
          t && t.title && typeof t.title === 'string' && t.title.trim() !== ""
        );

        setTasks(validTasks);
      } else {
        setTasks([]);
      }
    } catch (err) {
      setError("Gagal memuat daftar tugas.");
      console.error(err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTasks();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FB' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >

        {/* HEADER SECTION */}
        <View style={{
          flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
          paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F1F5F9'
        }}>
          <TouchableOpacity onPress={() => router.push('/profile')}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/150?u=1' }}
              style={{ width: 38, height: 38, borderRadius: 12 }}
            />
            <Text style={{ fontSize: 18, fontWeight: '800', marginLeft: 12, color: '#1E293B' }}>
              Alex Rivera
            </Text>
          </View>
          </TouchableOpacity>
          
          <TouchableOpacity
             onPress={() => router.push('/pengaturan')}
            style={{ padding: 8, backgroundColor: '#FFF', borderRadius: 10, elevation: 1 }}
          >
            <Settings size={20} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* MOMENTUM CARD */}
        <View style={{ padding: 25 }}>
          <Text style={{ fontSize: 11, color: '#94A3B8', fontWeight: '800', letterSpacing: 1 }}>DAILY MOMENTUM</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
            <Text style={{ fontSize: 52, fontWeight: '900', color: '#1E293B' }}>
              {tasks.length > 0 ? "84%" : "0%"}
            </Text>
            <View style={{ marginLeft: 20 }}>
              <Text style={{ color: '#6366F1', fontWeight: 'bold', fontSize: 16 }}>
                {tasks.length > 0 ? "Focusing" : "Resting"}
              </Text>
              <Text style={{ color: '#64748B', fontSize: 13, marginTop: 2 }}>
                {tasks.length} tasks active
              </Text>
            </View>
          </View>
        </View>

        {/* SECTION TODAY */}
        <View style={{
          flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
          paddingHorizontal: 20, marginBottom: 15
        }}>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1E293B' }}>Today</Text>
          <View style={{ backgroundColor: '#F1F5F9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 }}>
            <Text style={{ fontSize: 10, fontWeight: '800', color: '#64748B' }}>{tasks.length} TASKS</Text>
          </View>
        </View>

        {/* DATA RENDERING */}
        {error ? (
          <View style={{ alignItems: 'center', padding: 40 }}>
            <AlertCircle size={40} color="#EF4444" />
            <Text style={{ color: '#EF4444', marginTop: 12, fontWeight: '600' }}>{error}</Text>
            <TouchableOpacity onPress={loadTasks} style={{ marginTop: 15 }}>
              <Text style={{ color: '#6366F1', fontWeight: 'bold' }}>Coba Lagi</Text>
            </TouchableOpacity>
          </View>
        ) : tasks.length === 0 ? (
          <View style={{ alignItems: 'center', padding: 40 }}>
            <Text style={{ color: '#94A3B8', fontSize: 15 }}>No tasks for today. Start fresh!</Text>
          </View>
        ) : (
          tasks.map((item, index) => (
            <TouchableOpacity
              key={item.id ? item.id.toString() : index.toString()}
              activeOpacity={0.7}
              onPress={() => router.push({
                pathname: '/detailday',
                params: {
                  id: item.id,
                  title: item.title,
                  time: item.time,    
                  date: item.date,    
                  category: item.category
                }
              })}
            >
              <CardToday item={item} />
            </TouchableOpacity>
          ))
        )}

        {/* UPCOMING SECTION */}
        <View style={{
          flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
          paddingHorizontal: 20, marginTop: 25, marginBottom: 15
        }}>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1E293B' }}>Upcoming</Text>
          <TouchableOpacity>
            <Text style={{ color: '#6366F1', fontWeight: '700' }}>See all</Text>
          </TouchableOpacity>
        </View>

        {/* TOMORROW PREVIEW */}
        <View style={{
          backgroundColor: '#F1F5F9', marginHorizontal: 20, padding: 20, borderRadius: 24, marginBottom: 15
        }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ fontSize: 11, fontWeight: '900', color: '#94A3B8' }}>TOMORROW</Text>
            <Calendar size={18} color="#7C73E6" />
          </View>
          <Text style={{ fontSize: 17, fontWeight: '700', color: '#1E293B', marginBottom: 4 }}>
            Client Presentation: Kinetic Project
          </Text>
          <Text style={{ fontSize: 14, color: '#64748B', lineHeight: 20 }}>
            Check wireframes & slide deck content.
          </Text>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        activeOpacity={0.9}
        style={{
          position: 'absolute', bottom: 30, right: 25,
          backgroundColor: '#6366F1', width: 64, height: 64, borderRadius: 20,
          justifyContent: 'center', alignItems: 'center',
          elevation: 8, shadowColor: '#6366F1', shadowOpacity: 0.4, shadowRadius: 10
        }}
        onPress={() => router.push('/tambahtask')}
      >
        <Plus size={32} color="#FFF" strokeWidth={3} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}