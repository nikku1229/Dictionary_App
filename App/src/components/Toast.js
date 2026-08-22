import { useEffect, useRef } from "react";
import { Text, Animated } from "react-native";
import useSearchStore from "../store/useSearchStore";
import { ToastStyle } from "../../styles/components/ToastStyle";
import { Ionicons } from "@expo/vector-icons";

const Toast = () => {
  const { toast } = useSearchStore();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (toast) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();

      const timer = setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start();
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    toast && (
      <Animated.View style={[ToastStyle.toastContainer, { opacity: fadeAnim }]}>
        <Ionicons name="alert-circle-outline" size={16} />
        <Text>{toast}</Text>
      </Animated.View>
    )
  );
};

export default Toast;
