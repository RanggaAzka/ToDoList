import TaskCard from "@/components/TaskCard";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView style={{ padding: 20 }}>
        
        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: "700" }}>
          Completed
        </Text>
        <Text style={{ color: "#888", marginBottom: 20 }}>
          84 Tasks Finished
        </Text>

        {/* Today */}
        <Text style={{ fontWeight: "600", marginBottom: 10 }}>
          Today
        </Text>
        
        <TaskCard
                  title="Quarterly Financial Review"
                  category="DEEP WORK"
                  time="2H 15M" highlight={undefined}        />

        <TaskCard
                  title="Draft Pitch Deck for VCs"
                  category="STRATEGIC"
                  time="45M" highlight={undefined}        />

        {/* Yesterday */}
        <Text style={{ fontWeight: "600", marginTop: 20, marginBottom: 10 }}>
          Yesterday
        </Text>

        <TaskCard
          title="System Architecture Design"
          category="HIGH PRIORITY"
          time=""
          highlight="HIGH PRIORITY"
        />

        <TaskCard
                  title="Weekly Sync with Product Team"
                  category="MEETINGS"
                  time="1H" highlight={undefined}        />

        {/* Bottom Card */}
        <View
          style={{
            marginTop: 30,
            padding: 20,
            borderRadius: 20,
            backgroundColor: "#5B4BFF",
          }}
        >
          <Text style={{ color: "#ccc", fontSize: 12 }}>
            EFFICIENCY REPORT
          </Text>

          <Text
            style={{
              color: "white",
              fontSize: 18,
              fontWeight: "600",
              marginVertical: 10,
            }}
          >
            You're 15% more productive than last week.
          </Text>

          <View style={{ flexDirection: "row", gap: 10 }}>
            <View
              style={{
                flex: 1,
                backgroundColor: "#6c5cff",
                padding: 12,
                borderRadius: 12,
              }}
            >
              <Text style={{ color: "#ccc", fontSize: 12 }}>STREAK</Text>
              <Text style={{ color: "white", fontSize: 16 }}>
                12 Days
              </Text>
            </View>

            <View
              style={{
                flex: 1,
                backgroundColor: "#6c5cff",
                padding: 12,
                borderRadius: 12,
              }}
            >
              <Text style={{ color: "#ccc", fontSize: 12 }}>VELOCITY</Text>
              <Text style={{ color: "white", fontSize: 16 }}>
                4.2 Tasks/Day
              </Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}