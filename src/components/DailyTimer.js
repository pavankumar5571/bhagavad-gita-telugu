import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS, SPACING } from "../utils/theme";

const DAILY_GOAL_SECONDS = 600;

const DailyTimer = ({ listenedSeconds }) => {
  const progress = Math.min(listenedSeconds / DAILY_GOAL_SECONDS, 1);
  const remainingSeconds = Math.max(DAILY_GOAL_SECONDS - listenedSeconds, 0);
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const isComplete = listenedSeconds >= DAILY_GOAL_SECONDS;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>
          {isComplete ? "రోజువారీ లక్ష్యం పూర్తయింది!" : "నేటి లక్ష్యం: 10 నిమిషాలు"}
        </Text>
        <Text style={styles.timeText}>
          {isComplete
            ? "అభినందనలు! \u{1F64F}"
            : `${minutes}:${seconds.toString().padStart(2, "0")} మిగిలింది`}
        </Text>
      </View>
      <View style={styles.progressBarBg}>
        <View
          style={[
            styles.progressBarFill,
            {
              width: `${progress * 100}%`,
              backgroundColor: isComplete
                ? COLORS.success
                : COLORS.timerActive,
            },
          ]}
        />
      </View>
      <Text style={styles.progressText}>
        {Math.floor(listenedSeconds / 60)}:
        {(listenedSeconds % 60).toString().padStart(2, "0")} / 10:00
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.timerBg,
    borderRadius: 16,
    padding: SPACING.md,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    flex: 1,
  },
  timeText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: "600",
  },
  progressBarBg: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: "right",
    marginTop: SPACING.xs,
  },
});

export default DailyTimer;
