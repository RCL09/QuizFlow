import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { COLORS } from "@/constants/themes";

interface FilterChipProps {
  label: string;
  ativo: boolean;
  onPress: () => void;
}

export function FilterChip({ label, ativo, onPress }: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, ativo && styles.chipActive]}
      accessibilityRole="button"
      accessibilityState={{ selected: ativo }}
    >
      <Text style={[styles.chipText, ativo && styles.chipTextActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: "#C9CBDA",
  },
  chipActive: {
    backgroundColor: "#DCD6F7",
    borderColor: "#DCD6F7",
  },
  chipText: {
    fontSize: 14.5,
    color: "#5B5A6B",
    fontWeight: "600",
  },
  chipTextActive: {
    color: COLORS.primaryDark,
    fontWeight: "800",
  },
});