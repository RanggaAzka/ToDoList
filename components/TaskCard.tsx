import React from "react";
import { Text, View } from "react-native";

type TaskCardProps = {
  title: string;
  category: string;
  time?: string;
  highlight?: string;
};

export default function TaskCard({
  title,
  category,
  time,
  highlight,
}: TaskCardProps) {
  return (
    <View
      style={{
        backgroundColor: "#F7F7F9", // lebih soft
        padding: 18,
        borderRadius: 20,
        marginBottom: 14,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        
        {/* Icon */}
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: "#5B4BFF",
            justifyContent: "center",
            alignItems: "center",
            marginRight: 14,
          }}
        >
          <Text style={{ color: "white", fontSize: 12 }}>✓</Text>
        </View>

        {/* Content */}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontWeight: "600",
              fontSize: 15,
              color: "#2B2B2B",
              marginBottom: 4,
            }}
          >
            {title}
          </Text>

          {/* kalau ada highlight → tampilkan pill */}
          {highlight ? (
            <View
              style={{
                backgroundColor: "#F9D5E5",
                paddingHorizontal: 8,
                paddingVertical: 3,
                borderRadius: 8,
                alignSelf: "flex-start",
              }}
            >
              <Text
                style={{
                  fontSize: 10,
                  color: "#C2185B",
                  fontWeight: "600",
                }}
              >
                {highlight}
              </Text>
            </View>
          ) : (
            <Text
              style={{
                fontSize: 11,
                color: "#9A9A9A",
                letterSpacing: 0.5,
              }}
            >
              {category} {time ? `• ${time}` : ""}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}