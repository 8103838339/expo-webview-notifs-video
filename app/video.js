import { Video } from "expo-av";
import React, { useRef, useState } from "react";
import { Button, StyleSheet, View } from "react-native";

export default function VideoPlayerScreen() {
  const videoRef = useRef(null);
  const [status, setStatus] = useState({});
  console.log("status", status);
  const HLS_URL = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";
  


  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={{ uri: HLS_URL }}
        style={{ width: "100%", height: 300 }}
        useNativeControls
        resizeMode="contain"
        onPlaybackStatusUpdate={(status) => setStatus(status)}
      />

      
      <View style={styles.controls}>
        <Button
          title={status.isPlaying ? "Pause" : "Play"}
          onPress={async () => {
            if (!videoRef.current) return;
            try {
              if (status.isPlaying) {
                await videoRef.current.pauseAsync();
              } else {
                await videoRef.current.playAsync();
              }
            } catch (e) {
              console.log("Error playing video:", e);
            }
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  video: { width: "100%", height: 300 },
  controls: { flexDirection: "row", justifyContent: "center", marginTop: 10 },
});
