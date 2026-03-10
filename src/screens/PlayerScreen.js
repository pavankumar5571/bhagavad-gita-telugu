import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Audio } from "expo-av";
import {
  getDailyProgress,
  saveDailyProgress,
  saveLastPlayedChapter,
  updateStreak,
} from "../utils/storage";
import chapters from "../data/chapters";
import { COLORS, SPACING, SHADOWS } from "../utils/theme";

const DAILY_GOAL_SECONDS = 600;

const PlayerScreen = ({ route, navigation }) => {
  const { chapter } = route.params;
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [dailySeconds, setDailySeconds] = useState(0);
  const intervalRef = useRef(null);
  const dailySecondsRef = useRef(0);

  const loadAndPlay = useCallback(async () => {
    try {
      setIsLoading(true);
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
      });

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: chapter.audioUrl },
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );
      setSound(newSound);
      setIsPlaying(true);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Alert.alert(
        "ఆడియో లోడ్ కాలేదు",
        "దయచేసి మీ ఇంటర్నెట్ కనెక్షన్ తనిఖీ చేయండి మరియు మళ్ళీ ప్రయత్నించండి.",
        [{ text: "సరే" }]
      );
    }
  }, [chapter.audioUrl]);

  const onPlaybackStatusUpdate = (status) => {
    if (status.isLoaded) {
      setPosition(Math.floor(status.positionMillis / 1000));
      setDuration(Math.floor(status.durationMillis / 1000) || 0);
      setIsPlaying(status.isPlaying);
      if (status.didJustFinish) {
        handleNextChapter();
      }
    }
  };

  useEffect(() => {
    const init = async () => {
      const progress = await getDailyProgress();
      setDailySeconds(progress);
      dailySecondsRef.current = progress;
      loadAndPlay();
    };
    init();

    return () => {
      if (sound) {
        sound.unloadAsync();
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(async () => {
        dailySecondsRef.current += 1;
        setDailySeconds(dailySecondsRef.current);
        await saveDailyProgress(dailySecondsRef.current);

        if (dailySecondsRef.current === DAILY_GOAL_SECONDS) {
          await updateStreak();
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying]);

  useEffect(() => {
    if (position > 0) {
      saveLastPlayedChapter(chapter.id, position * 1000);
    }
  }, [position, chapter.id]);

  const togglePlayPause = async () => {
    if (!sound) return;
    if (isPlaying) {
      await sound.pauseAsync();
    } else {
      await sound.playAsync();
    }
  };

  const seekForward = async () => {
    if (!sound) return;
    const newPos = Math.min((position + 10) * 1000, duration * 1000);
    await sound.setPositionAsync(newPos);
  };

  const seekBackward = async () => {
    if (!sound) return;
    const newPos = Math.max((position - 10) * 1000, 0);
    await sound.setPositionAsync(newPos);
  };

  const handleNextChapter = async () => {
    const nextIndex = chapters.findIndex((c) => c.id === chapter.id) + 1;
    if (nextIndex < chapters.length) {
      if (sound) {
        await sound.unloadAsync();
      }
      navigation.replace("Player", { chapter: chapters[nextIndex] });
    }
  };

  const handlePrevChapter = async () => {
    const prevIndex = chapters.findIndex((c) => c.id === chapter.id) - 1;
    if (prevIndex >= 0) {
      if (sound) {
        await sound.unloadAsync();
      }
      navigation.replace("Player", { chapter: chapters[prevIndex] });
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const dailyProgress = Math.min(dailySeconds / DAILY_GOAL_SECONDS, 1);
  const dailyRemaining = Math.max(DAILY_GOAL_SECONDS - dailySeconds, 0);
  const isGoalComplete = dailySeconds >= DAILY_GOAL_SECONDS;
  const progressPercent = duration > 0 ? (position / duration) * 100 : 0;

  return (
    <View style={styles.container}>
      <View style={styles.dailyBanner}>
        <Text style={styles.dailyText}>
          {isGoalComplete
            ? "\u2705 నేటి 10 నిమిషాల లక్ష్యం పూర్తయింది!"
            : `\u{23F1}\uFE0F ${formatTime(dailyRemaining)} మిగిలింది (నేటి లక్ష్యం)`}
        </Text>
        <View style={styles.dailyProgressBg}>
          <View
            style={[
              styles.dailyProgressFill,
              {
                width: `${dailyProgress * 100}%`,
                backgroundColor: isGoalComplete
                  ? COLORS.success
                  : COLORS.accent,
              },
            ]}
          />
        </View>
      </View>

      <View style={styles.chapterInfo}>
        <View style={styles.chapterBadge}>
          <Text style={styles.chapterNumber}>{chapter.id}</Text>
        </View>
        <Text style={styles.chapterTitle}>{chapter.title}</Text>
        <Text style={styles.chapterEnglish}>{chapter.titleEnglish}</Text>
        <Text style={styles.chapterDesc}>{chapter.description}</Text>
        <Text style={styles.versesInfo}>{chapter.verses} శ్లోకాలు</Text>
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressBarBg}>
          <View
            style={[styles.progressBarFill, { width: `${progressPercent}%` }]}
          />
        </View>
        <View style={styles.timeRow}>
          <Text style={styles.timeText}>{formatTime(position)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color={COLORS.primary} />
      ) : (
        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={handlePrevChapter}
            disabled={chapter.id === 1}
          >
            <Text
              style={[
                styles.skipIcon,
                chapter.id === 1 && styles.disabledIcon,
              ]}
            >
              {"\u23EE"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.seekButton} onPress={seekBackward}>
            <Text style={styles.seekText}>-10s</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.playButton}
            onPress={togglePlayPause}
          >
            <Text style={styles.playIcon}>
              {isPlaying ? "\u23F8\uFE0F" : "\u25B6\uFE0F"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.seekButton} onPress={seekForward}>
            <Text style={styles.seekText}>+10s</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.skipButton}
            onPress={handleNextChapter}
            disabled={chapter.id === 18}
          >
            <Text
              style={[
                styles.skipIcon,
                chapter.id === 18 && styles.disabledIcon,
              ]}
            >
              {"\u23ED"}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.chapterNav}>
        <TouchableOpacity
          style={[styles.navButton, chapter.id === 1 && styles.navDisabled]}
          onPress={handlePrevChapter}
          disabled={chapter.id === 1}
        >
          <Text
            style={[
              styles.navText,
              chapter.id === 1 && styles.navTextDisabled,
            ]}
          >
            {"\u25C0"} మునుపటి అధ్యాయం
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navButton, chapter.id === 18 && styles.navDisabled]}
          onPress={handleNextChapter}
          disabled={chapter.id === 18}
        >
          <Text
            style={[
              styles.navText,
              chapter.id === 18 && styles.navTextDisabled,
            ]}
          >
            తదుపరి అధ్యాయం {"\u25B6"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: SPACING.lg,
  },
  dailyBanner: {
    backgroundColor: COLORS.timerBg,
    marginHorizontal: SPACING.md,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  dailyText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  dailyProgressBg: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: "hidden",
  },
  dailyProgressFill: {
    height: "100%",
    borderRadius: 3,
  },
  chapterInfo: {
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  chapterBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
    ...SHADOWS.medium,
  },
  chapterNumber: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: "bold",
  },
  chapterTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: SPACING.xs,
  },
  chapterEnglish: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  chapterDesc: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: SPACING.xs,
  },
  versesInfo: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: "500",
  },
  progressSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: SPACING.xs,
  },
  timeText: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.md,
  },
  skipButton: {
    padding: SPACING.sm,
  },
  skipIcon: {
    fontSize: 28,
  },
  disabledIcon: {
    opacity: 0.3,
  },
  seekButton: {
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    marginHorizontal: SPACING.sm,
  },
  seekText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: SPACING.md,
    ...SHADOWS.medium,
  },
  playIcon: {
    fontSize: 32,
  },
  chapterNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
  },
  navButton: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  navDisabled: {
    opacity: 0.3,
  },
  navText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
  },
  navTextDisabled: {
    color: COLORS.textLight,
  },
});

export default PlayerScreen;
