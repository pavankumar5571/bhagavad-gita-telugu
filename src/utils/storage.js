import AsyncStorage from "@react-native-async-storage/async-storage";

const DAILY_PROGRESS_KEY = "daily_listening_progress";
const LAST_PLAYED_KEY = "last_played_chapter";
const STREAK_KEY = "listening_streak";

export const getDailyProgress = async () => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const data = await AsyncStorage.getItem(DAILY_PROGRESS_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (parsed.date === today) {
        return parsed.seconds || 0;
      }
    }
    return 0;
  } catch {
    return 0;
  }
};

export const saveDailyProgress = async (seconds) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const data = JSON.stringify({ date: today, seconds });
    await AsyncStorage.setItem(DAILY_PROGRESS_KEY, data);
  } catch {
    // silently fail
  }
};

export const getLastPlayedChapter = async () => {
  try {
    const data = await AsyncStorage.getItem(LAST_PLAYED_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const saveLastPlayedChapter = async (chapterId, positionMillis) => {
  try {
    const data = JSON.stringify({ chapterId, positionMillis });
    await AsyncStorage.setItem(LAST_PLAYED_KEY, data);
  } catch {
    // silently fail
  }
};

export const getStreak = async () => {
  try {
    const data = await AsyncStorage.getItem(STREAK_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      const today = new Date().toISOString().split("T")[0];
      const yesterday = new Date(Date.now() - 86400000)
        .toISOString()
        .split("T")[0];
      if (parsed.lastDate === today) {
        return parsed.count;
      }
      if (parsed.lastDate === yesterday) {
        return parsed.count;
      }
      return 0;
    }
    return 0;
  } catch {
    return 0;
  }
};

export const updateStreak = async () => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const data = await AsyncStorage.getItem(STREAK_KEY);
    let count = 1;
    if (data) {
      const parsed = JSON.parse(data);
      const yesterday = new Date(Date.now() - 86400000)
        .toISOString()
        .split("T")[0];
      if (parsed.lastDate === today) {
        return parsed.count;
      }
      if (parsed.lastDate === yesterday) {
        count = parsed.count + 1;
      }
    }
    await AsyncStorage.setItem(
      STREAK_KEY,
      JSON.stringify({ lastDate: today, count })
    );
    return count;
  } catch {
    return 1;
  }
};
