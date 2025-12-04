import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function WebViewScreen() {
  const router = useRouter();
  const responseListener = useRef(null);

  useEffect(() => {
    Notifications.requestPermissionsAsync();
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const goToVideo =
          response?.notification?.request?.content?.data?.goToVideo;

        if (goToVideo) {
          router.push("/video");
        }
      }
    );

    responseListener.current = subscription;

    return () => {
      subscription.remove();
    };
  }, []);

  const triggerNotification = async (msg, goToVideo = false) => {
    if (Platform.OS === "web") {
      alert(msg);
      if (goToVideo) router.push("/video");
      return;
    }

    const permission = await Notifications.getPermissionsAsync();
    if (permission.status !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        alert("Notification permissions not granted!");
        return;
      }
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: msg,
        body: "Tap to open video",
        data: { goToVideo },
      },
      trigger: { seconds: 3 },
    });
    if (goToVideo) router.push("/video");
  };


  return (
    <View style={{ flex: 1 }}>
      <View style={styles.btnWrapper}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => triggerNotification("Notification 1")}
        >
          <Text style={styles.btnText}>Notify 1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => triggerNotification("Notification 2", true)}
        >
          <Text style={styles.btnText}>Notify 2 & Open Video</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  btnWrapper: {
    padding: 20,
    gap: 15,
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  button: {
    width: "80%",
    backgroundColor: "#007AFF",
    borderRadius: 10,
    paddingVertical: 12,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
});
