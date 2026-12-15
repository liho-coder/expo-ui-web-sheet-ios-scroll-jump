import { BottomSheet } from "@expo/ui";
import { useState } from "react";
import { Platform, Pressable, Text, TextInput, View } from "react-native";

// Let the document scroll (like most websites) instead of Expo's default full-height root,
// so window.scrollY is non-zero when the sheet opens.
if (Platform.OS === "web" && typeof document !== "undefined") {
  const css = document.createElement("style");
  css.textContent = "html,body{height:auto!important;overflow:auto!important}#root{height:auto!important;display:block!important}";
  document.head.appendChild(css);
}

// Minimal repro: scroll the page down, open the sheet, tap the text field (iOS Safari).
export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ padding: 16 }}>
      {Array.from({ length: 40 }, (_, i) => (
        <View key={i} style={{ paddingVertical: 14, borderBottomWidth: 1, borderColor: "#ddd" }}>
          <Text>Row {i + 1}</Text>
          {i === 30 && (
            <Pressable
              onPress={() => setOpen(true)}
              style={{ marginTop: 8, padding: 12, backgroundColor: "#4630eb", borderRadius: 8 }}
            >
              <Text style={{ color: "white", textAlign: "center" }}>Open sheet (row 31)</Text>
            </Pressable>
          )}
        </View>
      ))}
      <BottomSheet isPresented={open} onDismiss={() => setOpen(false)}>
        <View style={{ padding: 16, gap: 12 }}>
          <Text>Tap the field below. On iOS Safari the page behind jumps.</Text>
          <TextInput
            placeholder="Tap me"
            style={{ borderWidth: 1, borderColor: "#999", borderRadius: 8, padding: 12, fontSize: 16 }}
          />
        </View>
      </BottomSheet>
    </View>
  );
}
