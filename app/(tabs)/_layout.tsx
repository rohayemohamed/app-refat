import React from "react";
import { Tabs, Redirect } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { View } from "react-native";
import { useAuth } from "./../../src/context/AuthContext";

export default function TabLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) return null;
  if (!user) return <Redirect href="/login" />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarHideOnKeyboard: true,

        tabBarStyle: {
          position: "absolute",
          left: 10,
          right: 10,
          bottom: 10,
          height: 72,
          backgroundColor: "#020617",
          borderTopWidth: 0,
          borderRadius: 22,
          paddingTop: 8,
          paddingBottom: 8,
          elevation: 8,
        },

        tabBarActiveTintColor: "#38bdf8",
        tabBarInactiveTintColor: "#64748b",

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          marginTop: 2,
        },

        tabBarItemStyle: {
          paddingVertical: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "الرئيسية",
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon focused={focused}>
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={size}
                color={color}
              />
            </TabIcon>
          ),
        }}
      />

      <Tabs.Screen
        name="topup"
        options={{
          title: "شحن",
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon focused={focused}>
              <MaterialCommunityIcons
                name={focused ? "lightning-bolt" : "lightning-bolt-outline"}
                size={size}
                color={color}
              />
            </TabIcon>
          ),
        }}
      />

      <Tabs.Screen
        name="charge"
        options={{
          title: "الباقات",
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon focused={focused}>
              <Ionicons
                name={focused ? "wallet" : "wallet-outline"}
                size={size}
                color={color}
              />
            </TabIcon>
          ),
        }}
      />

      <Tabs.Screen
        name="post-ad"
        options={{
          title: "إعلان",
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon focused={focused}>
              <Ionicons
                name={focused ? "megaphone" : "megaphone-outline"}
                size={size}
                color={color}
              />
            </TabIcon>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "حسابي",
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon focused={focused}>
              <Ionicons
                name={focused ? "person" : "person-outline"}
                size={size}
                color={color}
              />
            </TabIcon>
          ),
        }}
      />

      <Tabs.Screen
        name="marketplace"
        options={{
          title: "ماركت",
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon focused={focused}>
              <Ionicons
                name={focused ? "storefront" : "storefront-outline"}
                size={size}
                color={color}
              />
            </TabIcon>
          ),
        }}
      />

   <Tabs.Screen
  name="transfer"
  options={{
    title: "تحويل",
    tabBarIcon: ({ color, size, focused }) => (
      <TabIcon focused={focused}>
        <MaterialCommunityIcons
          name={focused ? "swap-horizontal-bold" : "swap-horizontal"}
          size={size}
          color={color}
        />
      </TabIcon>
    ),
  }}
/>
    </Tabs>
  );
}

function TabIcon({
  children,
  focused,
}: {
  children: React.ReactNode;
  focused: boolean;
}) {
  return (
    <View
      style={{
        minWidth: 44,
        height: 34,
        borderRadius: 999,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: focused ? "rgba(56, 189, 248, 0.14)" : "transparent",
      }}
    >
      {children}
    </View>
  );
}