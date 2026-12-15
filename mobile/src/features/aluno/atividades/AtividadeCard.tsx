import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "@/constants/themes";
import { Atividade, ESTILO_STATUS } from "@/src/types/atividade";

interface AtividadeCardProps {
  atividade: Atividade;
  onPress: (id: string) => void;
}

export function AtividadeCard({ atividade, onPress }: AtividadeCardProps) {
  const statusStyle = ESTILO_STATUS[atividade.status];
  const percentual = Math.round(atividade.progresso * 100);

  return (
    <Pressable
      onPress={() => onPress(atividade.id)}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={[styles.cardBar, { backgroundColor: atividade.cor }]} />

      <View style={styles.cardBody}>
        <View style={[styles.iconBox, { backgroundColor: atividade.corClara }]}>
          <Text style={styles.icon}>{atividade.icone}</Text>
        </View>

        <View style={styles.cardContent}>
          <View style={styles.titleRow}>
            <Text style={styles.cardTitle}>{atividade.titulo}</Text>
            <View style={[styles.statusPill, { backgroundColor: statusStyle.bg }]}>
              <Text style={[styles.statusText, { color: statusStyle.color }]}>
                {statusStyle.label}
              </Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${percentual}%`, backgroundColor: atividade.cor },
              ]}
            />
          </View>

          <Text style={styles.cardSub}>
            {atividade.turma} • {atividade.prazo}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: 14,
    overflow: "hidden",
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
  },
  cardBar: {
    width: 5,
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
  },
  cardBody: {
    flexDirection: "row",
    padding: 16,
    paddingLeft: 18,
    gap: 14,
    alignItems: "center",
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 24,
  },
  cardContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  cardTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: "800",
    color: "#111018",
    lineHeight: 22,
  },
  statusPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 11.5,
    fontWeight: "700",
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "#EAE7F1",
    marginTop: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
  },
  cardSub: {
    fontSize: 13,
    color: "#3D3655",
    marginTop: 9,
  },
});