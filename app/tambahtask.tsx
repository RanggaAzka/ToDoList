import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import {
  AlertCircle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MousePointer2,
  TrendingUp,
  X,
  Zap
} from 'lucide-react-native';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewTaskScreen() {
    const params = useLocalSearchParams();
    const isEditing = params.isEditing === "true";

    const [title, setTitle] = useState('');
    const [details, setDetails] = useState('');
    const [intensity, setIntensity] = useState('Steady Pace');
    const [viewDate, setViewDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date().getDate());

    useEffect(() => {
        if (isEditing) {
            // 1. Set Title & Details (Project Scope)
            setTitle(params.title as string || '');
            setDetails(params.details as string || '');
            
            // 2. Set Intensity
            const currentIntensity = params.intensity as string || 
                                   (params.priority === 'HIGH PRIORITY' ? 'High Priority' : 'Steady Pace');
            setIntensity(currentIntensity);

            // 3. Logika Parsing Tanggal (Membedah "14 April 2026")
            if (params.date) {
                const dateParts = (params.date as string).split(' ');
                if (dateParts.length === 3) {
                    const day = parseInt(dateParts[0]);
                    const monthStr = dateParts[1];
                    const year = parseInt(dateParts[2]);

                    setSelectedDate(day);
                    
                    // Mengonversi nama bulan kembali ke index (0-11)
                    const monthIndex = new Date(Date.parse(`${monthStr} 1, ${year}`)).getMonth();
                    setViewDate(new Date(year, monthIndex, 1));
                }
            }
        }
    }, [isEditing]);

    const currentMonthName = viewDate.toLocaleString('default', { month: 'long' });
    const currentYear = viewDate.getFullYear();

    const changeMonth = (offset: number) => {
        const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1);
        setViewDate(newDate);
    };

    const allDays = useMemo(() => {
        const year = viewDate.getFullYear();
        const month = viewDate.getMonth();
        const date = new Date(year, month, 1);
        const days = [];
        while (date.getMonth() === month) {
            days.push(new Date(date));
            date.setDate(date.getDate() + 1);
        }
        return days;
    }, [viewDate]);

    const saveTask = async () => {
        if (!title.trim()) {
            Alert.alert("Oops!", "Isi objektif tugasmu dulu ya!");
            return;
        }

        try {
            const existingData = await AsyncStorage.getItem('todo');
            let tasks = existingData ? JSON.parse(existingData) : [];

            // Data yang akan disimpan (baik baru maupun update)
            const taskData = {
                title: title.trim(),
                details: details.trim(),
                date: `${selectedDate} ${currentMonthName} ${currentYear}`,
                intensity: intensity,
                priority: intensity === 'High Priority' ? 'HIGH PRIORITY' : null,
                category: params.category || "General",
                time: isEditing ? params.time : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
            };

            if (isEditing) {
                // SINKRONISASI UPDATE
                tasks = tasks.map((t: any) => 
                    t.id == params.id ? { ...t, ...taskData } : t
                );
                Alert.alert("Sukses", "Tugas berhasil diperbarui!");
            } else {
                // SINKRONISASI CREATE
                const newTask = {
                    id: Date.now().toString(),
                    ...taskData,
                    completed: false
                };
                tasks = [newTask, ...tasks];
            }

            await AsyncStorage.setItem('todo', JSON.stringify(tasks));
            
            // Gunakan replace agar layar Home merender ulang data terbaru
            router.replace('/'); 
        } catch (e) {
            console.error(e);
            Alert.alert("Error", "Gagal menyimpan data.");
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#F0F2F8' }}>
            {/* HEADER */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 }}>
                <TouchableOpacity onPress={() => router.back()}>
                    <X size={24} color="#333" />
                </TouchableOpacity>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#333' }}>
                    {isEditing ? 'Edit Task' : 'New Task'}
                </Text>
                <TouchableOpacity onPress={saveTask}>
                    <Text style={{ fontSize: 16, color: '#6366F1', fontWeight: 'bold' }}>Save</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
                <View style={{ paddingHorizontal: 20 }}>
                    <Text style={{ fontSize: 12, color: '#8B5CF6', fontWeight: 'bold', letterSpacing: 1, marginBottom: 8 }}>
                        {isEditing ? 'UPDATE TASK' : 'TASK CREATION'}
                    </Text>
                    <Text style={{ fontSize: 36, fontWeight: 'bold', color: '#1F2937', lineHeight: 40, marginBottom: 30 }}>
                        {isEditing ? 'Refine your strategy.' : 'Define your next move.'}
                    </Text>

                    {/* INPUT: OBJECTIVE */}
                    <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#9CA3AF', marginBottom: 10 }}>THE OBJECTIVE</Text>
                    <View style={{ backgroundColor: '#E9ECF4', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 25 }}>
                        <TextInput
                            placeholder="What needs to be done?"
                            placeholderTextColor="#94A3B8"
                            value={title}
                            onChangeText={setTitle}
                            style={{ fontSize: 16, color: '#333' }}
                        />
                    </View>

                    {/* INPUT: DETAILS (PROJECT SCOPE) */}
                    <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#9CA3AF', marginBottom: 10 }}>CONTEXT & DETAILS</Text>
                    <View style={{ backgroundColor: '#E9ECF4', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12, height: 120, marginBottom: 25 }}>
                        <TextInput
                            placeholder="Add any specific requirements or links..."
                            placeholderTextColor="#94A3B8"
                            value={details}
                            onChangeText={setDetails}
                            multiline
                            textAlignVertical="top"
                            style={{ fontSize: 15, color: '#333', flex: 1 }}
                        />
                    </View>
                </View>

                {/* TIMELINE CARD */}
                <View style={{ backgroundColor: '#FFF', borderRadius: 24, padding: 20, marginHorizontal: 20, marginBottom: 15 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                        <View style={{ backgroundColor: '#DBEAFE', padding: 8, borderRadius: 10 }}>
                            <Calendar size={18} color="#2563EB" />
                        </View>
                        <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#6B7280', marginLeft: 12 }}>TIMELINE</Text>
                    </View>
                    
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: 20 }}>
                        <TouchableOpacity onPress={() => changeMonth(-1)}><ChevronLeft size={22} color="#6366F1" /></TouchableOpacity>
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1F2937' }}>{currentMonthName} {currentYear}</Text>
                        <TouchableOpacity onPress={() => changeMonth(1)}><ChevronRight size={22} color="#6366F1" /></TouchableOpacity>
                    </View>
                    
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View style={{ flexDirection: 'row', gap: 10 }}>
                            {allDays.map((dateObj, index) => {
                                const dayNum = dateObj.getDate();
                                const dayName = dateObj.toLocaleString('default', { weekday: 'narrow' });
                                const isSelected = selectedDate === dayNum;

                                return (
                                    <TouchableOpacity key={index} onPress={() => setSelectedDate(dayNum)} style={{ alignItems: 'center', width: 40 }}>
                                        <Text style={{ fontSize: 10, color: '#999', marginBottom: 8 }}>{dayName}</Text>
                                        <View style={{
                                            width: 35, height: 35, borderRadius: 12,
                                            backgroundColor: isSelected ? '#6366F1' : 'transparent',
                                            justifyContent: 'center', alignItems: 'center',
                                            borderWidth: isSelected ? 0 : 1, borderColor: '#F1F5F9'
                                        }}>
                                            <Text style={{ color: isSelected ? '#FFF' : '#333', fontWeight: '600' }}>{dayNum}</Text>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </ScrollView>
                </View>

                {/* INTENSITY CARD */}
                <View style={{ backgroundColor: '#FFF', borderRadius: 24, padding: 20, marginHorizontal: 20, marginBottom: 30 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                        <View style={{ backgroundColor: '#FCE7F3', padding: 8, borderRadius: 10 }}>
                            <AlertCircle size={18} color="#DB2777" />
                        </View>
                        <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#6B7280', marginLeft: 12 }}>INTENSITY</Text>
                    </View>

                    {[
                        { label: 'High Priority', icon: <Zap size={16} color="#6366F1" /> },
                        { label: 'Steady Pace', icon: <TrendingUp size={16} color="#6366F1" /> },
                        { label: 'Low Focus', icon: <MousePointer2 size={16} color="#6366F1" /> }
                    ].map((item) => (
                        <TouchableOpacity 
                            key={item.label}
                            onPress={() => setIntensity(item.label)}
                            style={{
                                flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', padding: 16,
                                borderRadius: 16, marginBottom: 10, borderWidth: 1.5,
                                borderColor: intensity === item.label ? '#6366F1' : 'transparent'
                            }}
                        >
                            <View style={{
                                width: 20, height: 20, borderRadius: 10, borderWidth: 2, 
                                borderColor: intensity === item.label ? '#6366F1' : '#CBD5E1',
                                justifyContent: 'center', alignItems: 'center', marginRight: 12
                            }}>
                                {intensity === item.label && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#6366F1' }} />}
                            </View>
                            <Text style={{ flex: 1, fontWeight: '600', color: intensity === item.label ? '#1E1B4B' : '#64748B' }}>{item.label}</Text>
                            {item.icon}
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            {/* FOOTER */}
            <View style={{ padding: 20, flexDirection: 'row', gap: 12, backgroundColor: '#F0F2F8' }}>
                <TouchableOpacity 
                    onPress={() => router.back()}
                    style={{ flex: 1, padding: 18, borderRadius: 24, backgroundColor: '#FFF', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' }}
                >
                    <Text style={{ fontWeight: 'bold', color: '#64748B' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    onPress={saveTask}
                    style={{ flex: 2, padding: 18, borderRadius: 24, backgroundColor: '#7C73E6', alignItems: 'center', elevation: 4 }}
                >
                    <Text style={{ fontWeight: 'bold', color: '#FFF' }}>
                        {isEditing ? 'Update Task' : 'Save Task'}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}