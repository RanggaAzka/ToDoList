import InputField from "@/components/InputField";
import React from "react";
import {
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function EditProfile() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600" }}>
            Edit Profile
          </Text>

          <Image
            source={{ uri: "https://i.pravatar.cc/100" }}
            style={{ width: 32, height: 32, borderRadius: 16 }}
          />
        </View>

        {/* Avatar */}
        <View style={{ alignItems: "center", marginBottom: 20 }}>
          <View>
            <Image
              source={{
                uri: "https://i.pravatar.cc/300",
              }}
              style={{
                width: 120,
                height: 120,
                borderRadius: 30,
              }}
            />

            {/* Camera Button */}
            <TouchableOpacity
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                backgroundColor: "#3B82F6",
                width: 36,
                height: 36,
                borderRadius: 18,
                justifyContent: "center",
                alignItems: "center",
                borderWidth: 3,
                borderColor: "#fff",
              }}
            >
              <Text style={{ color: "#fff" }}>📷</Text>
            </TouchableOpacity>
          </View>

          <Text style={{ marginTop: 10, fontSize: 11, color: "#8A8A8A" }}>
            MEMBER SINCE 2023
          </Text>

          <Text style={{ fontSize: 10, color: "#B0B0B0" }}>
            Recommended: 1000 × 1000px
          </Text>
        </View>
        

        {/* Form */}
        <InputField label="NAMA LENGKAP" value="Alex Rivers" />
        <InputField
          label="EMAIL ADDRESS"
          value="alex.rivers@atelier.digital"
        />
        <InputField
          label="BIO"
          value="Digital Curator & Minimalist Architect. Crafting experiences that breathe in the Digital Atelier."
          multiline
        />

        {/* Bottom Info Cards */}
        <View style={{ flexDirection: "row", gap: 10 }}>
          <View
            style={{
              flex: 1,
              backgroundColor: "#F3F3F5",
              padding: 14,
              borderRadius: 14,
            }}
          >
            <Text style={{ fontSize: 10, color: "#8A8A8A" }}>
              LOCATION
            </Text>
            <Text style={{ fontSize: 13, marginTop: 4 }}>
              Copenhagen, DK
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: "#F3F3F5",
              padding: 14,
              borderRadius: 14,
            }}
          >
            <Text style={{ fontSize: 10, color: "#8A8A8A" }}>
              THEME
            </Text>
            <Text style={{ fontSize: 13, marginTop: 4 }}>
              Azure Light
            </Text>
          </View>
        </View>

        {/* Buttons */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 30,
          }}
        >
          <Text style={{ color: "#8A8A8A" }}>Discard Changes</Text>

          <TouchableOpacity
            style={{
              backgroundColor: "#3B82F6",
              paddingVertical: 14,
              paddingHorizontal: 24,
              borderRadius: 30,
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "600" }}>
              Save Changes
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}