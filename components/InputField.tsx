// components/InputField.tsx
import React from "react";
import { Text, TextInput, View } from "react-native";

type Props = {
  label: string;
  value: string;
  multiline?: boolean;
};

export default function InputField({ label, value, multiline }: Props) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Text
        style={{
          fontSize: 11,
          letterSpacing: 1,
          color: "#8A8A8A",
          marginBottom: 6,
        }}
      >
        {label}
      </Text>

      <TextInput
        value={value}
        multiline={multiline}
        style={{
          backgroundColor: "#F3F3F5",
          padding: 14,
          borderRadius: 12,
          fontSize: 14,
          color: "#333",
          height: multiline ? 100 : 48,
          textAlignVertical: multiline ? "top" : "center",
        }}
      />
    </View>
  );
}