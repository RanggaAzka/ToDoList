import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import {
    ArrowLeft,
    Calendar,
    CheckCircle2,
    Clock,
    Edit2,
    Paperclip,
    Trash2
} from "lucide-react-native";
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DetailTaskScreen() {
    // Ambil data lengkap dari params (pastikan pengirim juga mengirim intensity dan details)
    const { title, time, category, id, date, details, intensity, priority } = useLocalSearchParams();
    const [completedSubtasks, setCompletedSubtasks] = useState([1]);

    const subtasks = [
        { id: 1, title: "Audit existing color palette tokens", hasAttachment: false },
        { id: 2, title: 'Draft "No-Line" rule documentation', hasAttachment: true },
        { id: 3, title: "Test typography scale in mobile viewports", hasAttachment: false },
    ];

    // --- FUNGSI EDIT ---
    const handleEdit = () => {
        router.push({
            pathname: "/tambahtask", // Pastikan path ini sesuai dengan file NewTaskScreen Anda
            params: { 
                id, 
                title, 
                time, 
                category, 
                date,
                details, // Mengirim Project Scope untuk diedit
                intensity, // Mengirim Intensity untuk diedit
                priority,
                isEditing: "true" 
            }
        });
    };

    // --- FUNGSI HAPUS ---
    const handleDelete = () => {
        Alert.alert(
            "Hapus Tugas",
            "Apakah Anda yakin ingin menghapus tugas ini?",
            [
                { text: "Batal", style: "cancel" },
                { 
                    text: "Hapus", 
                    style: "destructive", 
                    onPress: async () => {
                        try {
                            const savedData = await AsyncStorage.getItem('todo');
                            if (savedData !== null) {
                                const tasks = JSON.parse(savedData);
                                const remainingTasks = tasks.filter((item: any) => item.id != id);
                                await AsyncStorage.setItem('todo', JSON.stringify(remainingTasks));
                                router.replace('/'); // Gunakan replace ke home agar data refresh
                            }
                        } catch (error) {
                            Alert.alert("Error", "Gagal menghapus data.");
                        }
                    } 
                }
            ]
        );
    };

    const toggleSubtask = (id: number) => {
        if (completedSubtasks.includes(id)) {
            setCompletedSubtasks(completedSubtasks.filter(itemId => itemId !== id));
        } else {
            setCompletedSubtasks([...completedSubtasks, id]);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FB' }}>
            {/* HEADER */}
            <View style={{
                flexDirection: 'row', justifyContent: 'space-between',
                alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15
            }}>
                <TouchableOpacity onPress={() => router.back()} style={{ padding: 4 }}>
                    <ArrowLeft size={24} color="#1E293B" />
                </TouchableOpacity>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1E293B' }}>Task Detail</Text>
                
                <TouchableOpacity onPress={handleEdit} style={{ padding: 4 }}>
                    <Edit2 size={20} color="#1E293B" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
                <View style={{ flexDirection: 'row', paddingHorizontal: 20, marginTop: 10 }}>
                    {/* Badge Priority dinamis berdasarkan data */}
                    <View style={{ 
                        backgroundColor: priority === 'HIGH PRIORITY' || intensity === 'High Priority' ? '#FCE7F3' : '#F1F5F9', 
                        paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginRight: 8 
                    }}>
                        <Text style={{ 
                            fontSize: 10, fontWeight: '800', 
                            color: priority === 'HIGH PRIORITY' || intensity === 'High Priority' ? '#DB2777' : '#64748B' 
                        }}>
                            {(Array.isArray(intensity) ? intensity[0] : intensity) || (Array.isArray(priority) ? priority[0] : priority) || "NORMAL"}
                        </Text>
                    </View>
                    <View style={{ backgroundColor: '#DBEAFE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 }}>
                        <Text style={{ fontSize: 10, fontWeight: '800', color: '#2563EB' }}>{category || "GENERAL"}</Text>
                    </View>
                </View>

                {/* TITLE */}
                <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
                    <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#1E293B', lineHeight: 38 }}>
                        {title || "Untitled Task"}
                    </Text>

                    <View style={{ flexDirection: 'row', marginTop: 20 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 25 }}>
                            <Calendar size={16} color="#6366F1" />
                            <Text style={{ marginLeft: 8, color: '#64748B', fontSize: 14, fontWeight: '500' }}>
                                {date || "No Date"}
                            </Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Clock size={16} color="#6366F1" />
                            <Text style={{ marginLeft: 8, color: '#64748B', fontSize: 14, fontWeight: '500' }}>
                                {time || "00:00"}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* PROJECT SCOPE - Sekarang menampilkan data 'details' asli */}
                <View style={{ paddingHorizontal: 20, marginTop: 35 }}>
                    <Text style={{ fontSize: 11, fontWeight: '800', color: '#94A3B8', letterSpacing: 1.2 }}>PROJECT SCOPE</Text>
                    <Text style={{ marginTop: 12, fontSize: 15, color: '#475569', lineHeight: 24 }}>
                        {details || `Fokus utama pada tugas ini adalah ${title}. Belum ada detail tambahan.`}
                    </Text>
                </View>

                {/* ROADMAP */}
                <View style={{ paddingHorizontal: 20, marginTop: 35 }}>
                    <Text style={{ fontSize: 11, fontWeight: '800', color: '#94A3B8', letterSpacing: 1.2 }}>EXECUTION ROADMAP</Text>
                    {subtasks.map((task) => {
                        const isDone = completedSubtasks.includes(task.id);
                        return (
                            <TouchableOpacity
                                key={task.id}
                                activeOpacity={0.7}
                                onPress={() => toggleSubtask(task.id)}
                                style={{
                                    backgroundColor: '#FFF', padding: 16, borderRadius: 16,
                                    flexDirection: 'row', alignItems: 'center', marginTop: 12,
                                    borderWidth: 1, borderColor: '#F1F5F9'
                                }}
                            >
                                {isDone ? <CheckCircle2 size={24} color="#6366F1" /> : <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#CBD5E1' }} />}
                                <Text style={{ marginLeft: 12, flex: 1, fontWeight: '500', color: isDone ? '#94A3B8' : '#1E293B', textDecorationLine: isDone ? 'line-through' : 'none' }}>
                                    {task.title}
                                </Text>
                                {task.hasAttachment && <Paperclip size={18} color="#6366F1" style={{ marginLeft: 8 }} />}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </ScrollView>

            {/* FOOTER */}
            <View style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: 20, flexDirection: 'row', backgroundColor: '#F8F9FB'
            }}>
                <TouchableOpacity style={{
                    flex: 1, backgroundColor: '#818CF8', height: 60, borderRadius: 20,
                    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginRight: 15
                }}>
                    <CheckCircle2 size={20} color="#FFF" style={{ marginRight: 10 }} />
                    <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 16 }}>Selesaikan</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    onPress={handleDelete}
                    style={{
                        width: 60, height: 60, backgroundColor: '#FFF', borderRadius: 20,
                        justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#F1F5F9'
                    }}
                >
                    <Trash2 size={24} color="#EF4444" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}