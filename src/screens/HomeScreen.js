import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import ChapterCard from "../components/ChapterCard";
import DailyTimer from "../components/DailyTimer";
import chapters from "../data/chapters";
import { getDailyProgress, getStreak } from "../utils/storage";
import { COLORS, SPACING } from "../utils/theme";

const HomeScreen = ({ navigation }) => {
  const [dailySeconds, setDailySeconds] = useState(0);
  const [streak, setStreak] = useState(0);

  const loadProgress = useCallback(async () => {
    const seconds = await getDailyProgress();
    const currentStreak = await getStreak();
    setDailySeconds(seconds);
    setStreak(currentStreak);
  }, []);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  useFocusEffect(
    useCallback(() => {
      loadProgress();
    }, [loadProgress])
  );

  const handleChapterPress = (chapter) => {
    navigation.navigate("Player", { chapter });
  };

  const renderHeader = () => (
    <View>
      <View style={styles.headerContainer}>
        <Text style={styles.greeting}>{"\u{1F64F}"} హరే కృష్ణ</Text>
        <Text style={styles.headerTitle}>భగవద్గీత</Text>
        <Text style={styles.headerSubtitle}>తెలుగులో వినండి</Text>
        {streak > 0 && (
          <View style={styles.streakBadge}>
            <Text style={styles.streakText}>
              {"\u{1F525}"} {streak} రోజుల వరుస
            </Text>
          </View>
        )}
      </View>
      <DailyTimer listenedSeconds={dailySeconds} />
      <Text style={styles.sectionTitle}>అధ్యాయాలు</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <FlatList
        data={chapters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ChapterCard chapter={item} onPress={handleChapterPress} />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerContainer: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
  },
  greeting: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  headerSubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  streakBadge: {
    backgroundColor: COLORS.accent,
    alignSelf: "flex-start",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    marginTop: SPACING.sm,
  },
  streakText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.dark,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  list: {
    paddingBottom: SPACING.xxl,
  },
});

export default HomeScreen;
