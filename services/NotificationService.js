import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

// Configure how notifications appear when app is foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotificationsAsync() {
  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      console.log("Failed to get push token for push notification!");
      return;
    }

    // Android channel
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }
  } else {
    console.log("Must use physical device for Push Notifications");
  }
}

// schedule a local notification after `seconds` seconds
export async function scheduleNotification({
  title,
  body,
  seconds = 3,
  data = {},
}) {
  return await Notifications.scheduleNotificationAsync({
    content: { title, body, data },
    trigger: { seconds },
  });
}

// handle response when a notification is tapped
export function handleNotificationResponse(response) {
  try {
    const data = response.notification.request.content.data || {};
    // We store a `navigateTo` field to instruct the app to navigate
    const navigateTo = data.navigateTo;
    if (navigateTo) {
      // We cannot navigate here directly because NavigationContainer is not available in this module.
      // Instead, set a global custom event or use a navigation ref. For simplicity, we set a global.
      // The app's components can listen for this global command.
      global.__NOTIF_NAV__ = navigateTo;
    }
  } catch (e) {
    console.log("Error handling notification response", e);
  }
}
