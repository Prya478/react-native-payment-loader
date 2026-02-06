import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Animated, Dimensions } from "react-native";
import Svg, { Rect, Line, Polygon } from "react-native-svg";
import { COLORS } from "../theme/colors";

const { width } = Dimensions.get("window");

export default function PaymentLoader() {
  const progress = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const flowAnim = useRef(new Animated.Value(-100)).current;

  const [title, setTitle] = useState("Debit initiated");
  const [sub, setSub] = useState("Amount is being debited");
  const [success, setSuccess] = useState(false);

  /* FLOAT */
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -3, duration: 1500, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  /* BANK GLOW */
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 1300, useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 1300, useNativeDriver: false }),
      ])
    ).start();
  }, []);

  /* FLOW SHIMMER */
  useEffect(() => {
    Animated.loop(
      Animated.timing(flowAnim, {
        toValue: 100,
        duration: 1600,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  /* PAYMENT FLOW */
  useEffect(() => {
    Animated.timing(progress, { toValue: 0.4, duration: 1500, useNativeDriver: false }).start();

    const t1 = setTimeout(() => {
      setTitle("Processing payment");
      setSub("Securely transferring funds");
      Animated.timing(progress, { toValue: 0.75, duration: 1500, useNativeDriver: false }).start();
    }, 1800);

    const t2 = setTimeout(() => {
      setTitle("Waiting for bank confirmation");
      setSub("This may take a few seconds");
      Animated.timing(progress, { toValue: 0.92, duration: 1500, useNativeDriver: false }).start();
    }, 3600);

    const t3 = setTimeout(() => {
      setTitle("Payment successful");
      setSub("Amount debited successfully");
      setSuccess(true);
      Animated.timing(progress, { toValue: 1, duration: 1500, useNativeDriver: false }).start();
    }, 5600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const glowRadius = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 6],
  });

  return (
    <View style={styles.screen}>
      <View style={[styles.card, success && styles.successCard]}>

        {/* FLOW */}
        <View style={styles.flow}>

          {/* WALLET */}
          <Animated.View style={[styles.iconBox, { transform: [{ translateY: floatAnim }] }]}>
            <CardIcon success={success} />
          </Animated.View>

          {/* LEFT CONNECTOR */}
          <View style={styles.connector} />

          {/* MAIN FLOW LINE */}
          <View style={styles.flowLine}>
            <Animated.View
              style={[
                styles.flowShimmer,
                { transform: [{ translateX: flowAnim }] },
              ]}
            />
          </View>

          {/* RIGHT CONNECTOR */}
          <View style={styles.connector} />

          {/* BANK */}
          <Animated.View
            style={[
              styles.iconBox,
              {
                shadowRadius: glowRadius,
                backgroundColor: success
                  ? "rgba(75,162,55,0.12)"
                  : "#f6f6f6",
              },
            ]}
          >
            <BankIcon success={success} />
          </Animated.View>

        </View>

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.sub}>{sub}</Text>

        <View style={styles.progressWrap}>
          <Animated.View
            style={[
              styles.progress,
              {
                width: progressWidth,
                backgroundColor: success ? COLORS.success : COLORS.neutral,
              },
            ]}
          />
        </View>

        <Text style={styles.footer}>Please don’t close the app</Text>
      </View>
    </View>
  );
}

/* ICONS */

const CardIcon = ({ success }: { success: boolean }) => (
  <Svg width={30} height={30} viewBox="0 0 24 24"
    stroke={success ? COLORS.success : COLORS.neutral}
    fill="none" strokeWidth={1.6}>
    <Rect x="2" y="5" width="20" height="14" rx="3" />
    <Line x1="2" y1="10" x2="22" y2="10" />
  </Svg>
);

const BankIcon = ({ success }: { success: boolean }) => (
  <Svg width={30} height={30} viewBox="0 0 24 24"
    stroke={success ? COLORS.success : COLORS.neutral}
    fill="none" strokeWidth={1.6}>
    <Polygon points="12 3 2 9 22 9" />
    <Line x1="6" y1="9" x2="6" y2="20" />
    <Line x1="12" y1="9" x2="12" y2="20" />
    <Line x1="18" y1="9" x2="18" y2="20" />
  </Svg>
);

/* STYLES */

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f0f2f6",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    width: width > 380 ? 360 : "100%",
    backgroundColor: "rgba(255,255,255,0.96)",
    borderRadius: 26,
    padding: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 6,
  },
  successCard: {
    shadowColor: COLORS.success,
  },
  flow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: "#f6f6f6",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
  },
  connector: {
    width: 16,              // 🔥 distance increase
    height: 3,
    backgroundColor: COLORS.line,
  },
  flowLine: {
    flex: 1,
    height: 3,
    backgroundColor: COLORS.line,
    borderRadius: 6,
    overflow: "hidden",
  },
  flowShimmer: {
    width: "40%",
    height: "100%",
    backgroundColor: "#bdbdbd",
    opacity: 0.6,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: COLORS.neutral,
  },
  sub: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 6,
  },
  progressWrap: {
    width: "100%",
    height: 5,
    backgroundColor: COLORS.line,
    borderRadius: 10,
    marginTop: 22,
    overflow: "hidden",
  },
  progress: {
    height: "100%",
  },
  footer: {
    marginTop: 18,
    fontSize: 12,
    color: "#9b9b9b",
  },
});
