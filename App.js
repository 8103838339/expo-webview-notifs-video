import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as Notifications from "expo-notifications";
import React, { useEffect, useRef } from "react";
import VideoPlayerScreen from "./screens/VideoPlayerScreen";
import WebViewScreen from "./screens/WebViewScreen";
import { handleNotificationResponse, registerForPushNotificationsAsync } from "./services/NotificationService";


const Stack = createNativeStackNavigator();

export default function App() {
  const responseListener = useRef();

  useEffect(() => {
    // Request permissions for notifications
    registerForPushNotificationsAsync();

    // Listener: user taps notification
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        handleNotificationResponse(response);
      });

    return () => {
      if (responseListener.current) {
        Notifications.removeNotificationSubscription(responseListener.current);
      }
    };
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WebView">
        <Stack.Screen
          name="WebView"
          component={WebViewScreen}
          options={{ title: "WebView + Notifications" }}
        />
        <Stack.Screen
          name="VideoPlayer"
          component={VideoPlayerScreen}
          options={{ title: "Video Player" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
