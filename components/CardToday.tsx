import { Clock, Folder } from 'lucide-react-native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

// Kita buat tipenya agar TypeScript tidak komplain
interface TaskItem {
  priority?: string;
  title: string;
  time?: string;
  category?: string;
}

export default function CardToday({ item }: { item: TaskItem }) {
  // Error Handling: Jika item tidak ada, jangan render apa pun
  if (!item) return null;

  return (
    <View style={{ 
      backgroundColor: '#FFF', 
      marginHorizontal: 20, 
      borderRadius: 16, 
      padding: 16, 
      flexDirection: 'row', 
      marginBottom: 12, 
      elevation: 2, 
      shadowColor: '#000', 
      shadowOpacity: 0.05, 
      shadowRadius: 5 
    }}>
      {/* CHECKBOX CIRCLE */}
      <TouchableOpacity 
        activeOpacity={0.7}
        style={{ 
          width: 24, 
          height: 24, 
          borderRadius: 12, 
          borderWidth: 2, 
          borderColor: '#7C73E6', 
          marginRight: 15 
        }} 
      />

      <View style={{ flex: 1 }}>
        {/* PRIORITY TAG */}
        {item.priority && (
          <View style={{ 
            backgroundColor: '#FFD1E8', 
            alignSelf: 'flex-start', 
            paddingHorizontal: 8, 
            paddingVertical: 2, 
            borderRadius: 6, 
            marginBottom: 5 
          }}>
            <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#D81B60' }}>
              {item.priority}
            </Text>
          </View>
        )}

        {/* TASK TITLE */}
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#333' }}>
          {item.title || "Untitled Task"}
        </Text>

        {/* METADATA */}
        <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center' }}>
          <Clock size={14} color="#999" />
          <Text style={{ fontSize: 12, color: '#999', marginLeft: 4 }}>
            {item.time || 'Anytime'}
          </Text>
          
          <Folder size={14} color="#999" style={{ marginLeft: 12 }} />
          <Text style={{ fontSize: 12, color: '#999', marginLeft: 4 }}>
            {item.category || 'General'}
          </Text>
        </View>
      </View>
    </View>
  );
}