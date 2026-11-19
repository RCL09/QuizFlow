import React, { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProfessorInicioScreen, {
  AtividadeRecente,
  COLORS,
  ProfessorTab,
  TurmaResumo,
} from "./ProfessorInicioScreen";

interface ProfessorAppProps {
  userName: string;
  authToken: string;
  onLogout: () => void;
}

const TURMAS_INICIAIS: TurmaResumo[] = [
  {
    id: "1",
    nome: "Matemática • 2º A",
    alunos: 32,
    taxa: 88,
    cor: COLORS.primary,
    bg: COLORS.primaryLight,
    icone: "calculator-outline",
  },
  {
    id: "2",
    nome: "Português • 1º B",
    alunos: 28,
    taxa: 76,
    cor: COLORS.cyan,
    bg: COLORS.cyanBg,
    icone: "text-outline",
  },
  {
    id: "3",
    nome: "Ciências • 3º A",
    alunos: 26,
    taxa: 93,
    cor: COLORS.green,
    bg: COLORS.greenBg,
    icone: "flask-outline",
  },
];

const ATIVIDADES_INICIAIS: AtividadeRecente[] = [
  {
    id: "1",
    titulo: "Desafio das frações",
    turma: "Matemática • 2º A",
    feito: 29,
    total: 32,
    status: "Em andamento",
  },
  {
    id: "2",
    titulo: "Interpretação de texto",
    turma: "Português • 1º B",
    feito: 28,
    total: 28,
    status: "Concluída",
  },
  {
    id: "3",
    titulo: "Sistema solar",
    turma: "Ciências • 3º A",
    feito: 21,
    total: 26,
    status: "Em andamento",
  },
];

export default function ProfessorApp({
  userName,
  onLogout,
}: ProfessorAppProps) {
  const [activeTab, setActiveTab] = useState<ProfessorTab>("inicio");
  const [turmas] = useState<TurmaResumo[]>(TURMAS_INICIAIS);
  const [atividades, setAtividades] =
    useState<AtividadeRecente[]>(ATIVIDADES_INICIAIS);

  // Estado do modal "+ Nova atividade"
  const [modalVisible, setModalVisible] = useState(false);
  const [novoTitulo, setNovoTitulo] = useState("");
  const [turmaSelecionadaId, setTurmaSelecionadaId] = useState(
    TURMAS_INICIAIS[0].id
  );

  function handleCriarAtividade() {
    if (!novoTitulo.trim()) return;
    const turmaObj =
      turmas.find((t) => t.id === turmaSelecionadaId) || turmas[0];

    const nova: AtividadeRecente = {
      id: String(Date.now()),
      titulo: novoTitulo.trim(),
      turma: turmaObj.nome,
      feito: 0,
      total: turmaObj.alunos,
      status: "Em andamento",
    };

    setAtividades((prev) => [nova, ...prev]);
    setNovoTitulo("");
    setModalVisible(false);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      {/* Barra superior da marca */}
      <View style={styles.topBar}>
        <View style={styles.brandGroup}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoLetter}>Q</Text>
          </View>
          <View>
            <Text style={styles.brandTitle}>QuizFlow</Text>
            <Text style={styles.brandSub}>Área do professor</Text>
          </View>
        </View>
        <Pressable onPress={onLogout} style={styles.topLogoutBtn}>
          <Ionicons name="log-out-outline" size={18} color={COLORS.textMuted} />
          <Text style={styles.topLogoutText}>Sair</Text>
        </Pressable>
      </View>

      {/* Conteúdo da aba ativa */}
      <View style={styles.content}>
        {activeTab === "inicio" && (
          <ProfessorInicioScreen
            nomeProfessor={userName}
            turmas={turmas}
            atividades={atividades}
            onNovaAtividade={() => setModalVisible(true)}
            onNavigateTab={setActiveTab}
            onLogout={onLogout}
          />
        )}

        {activeTab === "turmas" && (
          <ScrollView contentContainerStyle={styles.tabScroll}>
            <Text style={styles.pageTitle}>Suas turmas</Text>
            <Text style={styles.pageSubtitle}>
              Gerencie alunos e acompanhe o engajamento de cada turma.
            </Text>
            {turmas.map((turma) => (
              <View key={turma.id} style={styles.card}>
                <View style={styles.cardRow}>
                  <View
                    style={[styles.turmaIcon, { backgroundColor: turma.bg }]}
                  >
                    <Ionicons name={turma.icone} size={20} color={turma.cor} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{turma.nome}</Text>
                    <Text style={styles.cardMeta}>
                      {turma.alunos} alunos matriculados
                    </Text>
                  </View>
                  <Text style={[styles.badgeRate, { color: turma.cor }]}>
                    {turma.taxa}%
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        )}

        {activeTab === "atividades" && (
          <ScrollView contentContainerStyle={styles.tabScroll}>
            <View style={styles.tabHeaderRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.pageTitle}>Atividades</Text>
                <Text style={styles.pageSubtitle}>
                  Quizzes criados e publicados para suas turmas.
                </Text>
              </View>
              <Pressable
                style={styles.smallAddBtn}
                onPress={() => setModalVisible(true)}
              >
                <Ionicons name="add" size={18} color="#FFF" />
                <Text style={styles.smallAddText}>Nova</Text>
              </Pressable>
            </View>

            {atividades.map((atv) => {
              const concluida = atv.status === "Concluída";
              return (
                <View key={atv.id} style={styles.card}>
                  <View style={styles.cardRow}>
                    <Text style={[styles.cardTitle, { flex: 1 }]}>
                      {atv.titulo}
                    </Text>
                    <View
                      style={[
                        styles.pill,
                        {
                          backgroundColor: concluida
                            ? COLORS.primaryLight
                            : COLORS.greenBg,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.pillText,
                          {
                            color: concluida ? COLORS.primary : COLORS.green,
                          },
                        ]}
                      >
                        {atv.status}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.cardMeta}>
                    {atv.turma} • {atv.feito} de {atv.total} respostas
                  </Text>
                </View>
              );
            })}
          </ScrollView>
        )}

        {activeTab === "relatorios" && (
          <ScrollView contentContainerStyle={styles.tabScroll}>
            <Text style={styles.pageTitle}>Relatórios</Text>
            <Text style={styles.pageSubtitle}>
              Indicadores consolidados de aproveitamento por turma.
            </Text>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Média geral de acertos</Text>
              <Text style={styles.bigStat}>86%</Text>
              <Text style={styles.cardMeta}>
                Baseado nas respostas enviadas nos últimos 30 dias.
              </Text>
            </View>
          </ScrollView>
        )}
      </View>

      {/* Barra de Navegação Inferior (4 abas do layout) */}
      <View style={styles.bottomNav}>
        <NavTab
          icon="grid"
          label="Início"
          active={activeTab === "inicio"}
          onPress={() => setActiveTab("inicio")}
        />
        <NavTab
          icon="albums-outline"
          label="Turmas"
          active={activeTab === "turmas"}
          onPress={() => setActiveTab("turmas")}
        />
        <NavTab
          icon="add-circle-outline"
          label="Atividades"
          active={activeTab === "atividades"}
          onPress={() => setActiveTab("atividades")}
        />
        <NavTab
          icon="bar-chart-outline"
          label="Relatórios"
          active={activeTab === "relatorios"}
          onPress={() => setActiveTab("relatorios")}
        />
      </View>

      {/* Modal de Nova Atividade */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Nova atividade</Text>
            <Text style={styles.modalSubtitle}>
              Crie um quiz rápido e publique para uma turma.
            </Text>

            <Text style={styles.inputLabel}>TÍTULO DA ATIVIDADE</Text>
            <TextInput
              value={novoTitulo}
              onChangeText={setNovoTitulo}
              placeholder="Ex.: Equações de 1º grau"
              placeholderTextColor="#9AA6B8"
              style={styles.modalInput}
            />

            <Text style={styles.inputLabel}>SELECIONE A TURMA</Text>
            <View style={styles.turmaChips}>
              {turmas.map((t) => {
                const selected = t.id === turmaSelecionadaId;
                return (
                  <Pressable
                    key={t.id}
                    onPress={() => setTurmaSelecionadaId(t.id)}
                    style={[
                      styles.turmaChip,
                      selected && styles.turmaChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.turmaChipText,
                        selected && styles.turmaChipTextActive,
                      ]}
                    >
                      {t.nome}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </Pressable>
              <Pressable
                style={styles.confirmBtn}
                onPress={handleCriarAtividade}
              >
                <Text style={styles.confirmBtnText}>Publicar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function NavTab({
  icon,
  label,
  active,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.navItem}>
      <View style={[styles.navPill, active && styles.navPillActive]}>
        <Ionicons
          name={icon}
          size={20}
          color={active ? COLORS.primary : COLORS.textMuted}
        />
      </View>
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brandGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  logoLetter: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.textMain,
  },
  brandSub: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  topLogoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: COLORS.bg,
  },
  topLogoutText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textMuted,
  },
  content: {
    flex: 1,
  },
  tabScroll: {
    padding: 16,
    gap: 12,
  },
  tabHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.textMain,
  },
  pageSubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
    marginBottom: 6,
  },
  smallAddBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  smallAddText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 13,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  turmaIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.textMain,
  },
  cardMeta: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  badgeRate: {
    fontSize: 15,
    fontWeight: "800",
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pillText: {
    fontSize: 11,
    fontWeight: "600",
  },
  bigStat: {
    fontSize: 32,
    fontWeight: "800",
    color: COLORS.primary,
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  navPill: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 12,
  },
  navPillActive: {
    backgroundColor: COLORS.primaryLight,
  },
  navLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.textMuted,
  },
  navLabelActive: {
    color: COLORS.primary,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(24, 26, 42, 0.45)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textMain,
  },
  modalSubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.textMuted,
    letterSpacing: 0.8,
    marginTop: 4,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.textMain,
  },
  turmaChips: {
    gap: 8,
  },
  turmaChip: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  turmaChipActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  turmaChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textMain,
  },
  turmaChipTextActive: {
    color: COLORS.primary,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 8,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: COLORS.bg,
  },
  cancelBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textMuted,
  },
  confirmBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
  },
  confirmBtnText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});