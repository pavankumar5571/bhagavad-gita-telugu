export const COLORS = {
  primary: "#FF6B00",
  primaryDark: "#E05500",
  primaryLight: "#FF9A45",
  secondary: "#8B1A1A",
  accent: "#FFD700",
  background: "#FFF8F0",
  surface: "#FFFFFF",
  cardBg: "#FFF5EB",
  text: "#2D1810",
  textSecondary: "#6B4226",
  textLight: "#9B7B6B",
  border: "#F0DCC8",
  success: "#4CAF50",
  white: "#FFFFFF",
  dark: "#1A0F0A",
  gradientStart: "#FF6B00",
  gradientEnd: "#8B1A1A",
  timerBg: "#FFF0E0",
  timerActive: "#FF6B00",
  timerComplete: "#4CAF50",
};

export const FONTS = {
  regular: { fontSize: 16, color: COLORS.text },
  title: { fontSize: 24, fontWeight: "bold", color: COLORS.text },
  subtitle: { fontSize: 18, fontWeight: "600", color: COLORS.text },
  caption: { fontSize: 14, color: COLORS.textSecondary },
  small: { fontSize: 12, color: COLORS.textLight },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const SHADOWS = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
};
