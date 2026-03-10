import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getDailyProgress, getStreak } from "../utils/storage";
import { COLORS, SPACING, SHADOWS } from "../utils/theme";

const DAILY_GOAL_SECONDS = 600;

const ProgressScreen = () => {
  const [dailySeconds, setDailySeconds] = useState(0);
  const [streak, setStreak] = useState(0);

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        const seconds = await getDailyProgress();
        const currentStreak = await getStreak();
        setDailySeconds(seconds);
        setStreak(currentStreak);
      };
      loadData();
    }, [])
  );

  const progress = Math.min(dailySeconds / DAILY_GOAL_SECONDS, 1);
  const isComplete = dailySeconds >= DAILY_GOAL_SECONDS;
  const minutesListened = Math.floor(dailySeconds / 60);
  const secondsListened = dailySeconds % 60;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{"\u{1F4CA}"} మీ పురోగతి</Text>
        <Text style={styles.subtitle}>రోజువారీ వినడం ట్రాక్ చేయండి</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>నేటి లక్ష్యం</Text>
        <View style={styles.circleContainer}>
          <View
            style={[
              styles.circle,
              { borderColor: isComplete ? COLORS.success : COLORS.primary },
            ]}
          >
            <Text style={styles.circleTime}>
              {minutesListened}:{secondsListened.toString().padStart(2, "0")}
            </Text>
            <Text style={styles.circleLabel}>/ 10:00</Text>
          </View>
        </View>
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBarFill,
              {
                width: `${progress * 100}%`,
                backgroundColor: isComplete ? COLORS.success : COLORS.primary,
              },
            ]}
          />
        </View>
        <Text style={styles.progressLabel}>
          {isComplete
            ? "\u2705 అభినందనలు! నేటి లక్ష్యం పూర్తయింది!"
            : `${Math.round(progress * 100)}% పూర్తయింది`}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{"\u{1F525}"} వరుస రోజులు</Text>
        <Text style={styles.streakNumber}>{streak}</Text>
        <Text style={styles.streakLabel}>రోజులు వరుసగా వింటున్నారు</Text>
        {streak > 0 && (
          <Text style={styles.streakMotivation}>
            {streak >= 7
              ? "అద్భుతం! మీరు చాలా బాగా చేస్తున్నారు! \u{1F31F}"
              : streak >= 3
                ? "బాగుంది! కొనసాగించండి! \u{1F4AA}"
                : "మంచి ప్రారంభం! \u{1F331}"}
          </Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{"\u{1F4D6}"} గీత గురించి</Text>
        <Text style={styles.infoText}>
          భగవద్గీత 18 అధ్యాయాలు మరియు 700 శ్లోకాలతో కూడి ఉంది. ఇది మహాభారతంలో
          భీష్మ పర్వంలో భాగం. శ్రీకృష్ణుడు అర్జునుడికి యుద్ధభూమిలో ఉపదేశించిన
          దివ్య జ్ఞానం ఇది.
        </Text>
        <Text style={styles.tipText}>
          {"\u{1F4A1}"} ప్రతిరోజు 10 నిమిషాలు వినడం వల్ల మీ మనసుకు శాంతి
          లభిస్తుంది.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  circleContainer: {
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  circle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 6,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.cardBg,
  },
  circleTime: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
  },
  circleLabel: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: SPACING.sm,
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
  streakNumber: {
    fontSize: 56,
    fontWeight: "bold",
    color: COLORS.primary,
    textAlign: "center",
  },
  streakLabel: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: SPACING.sm,
  },
  streakMotivation: {
    fontSize: 15,
    color: COLORS.text,
    textAlign: "center",
    fontWeight: "500",
  },
  infoText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: SPACING.md,
  },
  tipText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "500",
    lineHeight: 22,
  },
});

export default ProgressScreen;
