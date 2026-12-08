import React, { useState } from "react";
import {
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
} from "react-native";

import TurmasScreen from "./TurmasScreen";
import AtividadesScreen from "./AtividadesScreen";
import NotasScreen from "./NotasScreen";

export type AlunoTab = "turmas" | "atividades" | "notas";

type Props = {
  userName?: string;
  authToken?: string | null;
  onLogout?: () => void;
};

export default function AlunoApp({ userName = "Aluno", authToken, onLogout }: Props) {
  const [tab, setTab] = useState<AlunoTab>("turmas");
  const [menuAberto, setMenuAberto] = useState(false);

  const inicial = userName ? userName.trim().charAt(0).toUpperCase() : "A";

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F1FB" />

      {/* CABEÇALHO GLOBAL UNIFICADO (QuizFlow na esquerda + Avatar único na direita) */}
      <View style={styles.header}>
        <Text style={styles.brand}>QuizFlow</Text>
        
        <Pressable 
          style={styles.avatar} 
          onPress={() => setMenuAberto(!menuAberto)}
        >
          <Text style={styles.avatarText}>{inicial}</Text>
        </Pressable>
      </View>

      <View style={styles.content}>
        {tab === "turmas" && (
          <TurmasScreen userName={userName} authToken={authToken} onLogout={onLogout} />
        )}
        {tab === "atividades" && (
          <AtividadesScreen userName={userName} authToken={authToken} onLogout={onLogout} />
        )}
        {tab === "notas" && (
          <NotasScreen userName={userName} authToken={authToken} onLogout={onLogout} />
        )}
      </View>

      {/* BARRA INFERIOR */}
      <View style={styles.bottomNav}>
        <NavItem
          icon="👥"
          label="Turmas"
          ativo={tab === "turmas"}
          onPress={() => setTab("turmas")}
        />
        <NavItem
          icon="📋"
          label="Atividades"
          ativo={tab === "atividades"}
          onPress={() => setTab("atividades")}
        />
        <NavItem
          icon="📄"
          label="Notas"
          ativo={tab === "notas"}
          onPress={() => setTab("notas")}
        />
      </View>

      {/* MODAL DO MENU DE PERFIL */}
      <Modal
        transparent={true}
        visible={menuAberto}
        animationType="fade"
        onRequestClose={() => setMenuAberto(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setMenuAberto(false)}>
          <View style={styles.menuBox}>
            
            <TouchableOpacity 
              style={styles.menuItem} 
              onPress={() => { 
                setMenuAberto(false); 
                console.log("Visualizar perfil"); 
              }}
            >
              <Text style={styles.menuText}>👤 Visualizar Perfil</Text>
            </TouchableOpacity>
            
            <View style={styles.divider} />
            
            <TouchableOpacity 
              style={styles.menuItem} 
              onPress={() => { 
                setMenuAberto(false); 
                if (onLogout) onLogout(); 
              }}
            >
              <Text style={[styles.menuText, { color: "#D93838" }]}>🚪 Sair da conta</Text>
            </TouchableOpacity>

          </View>
        </Pressable>
      </Modal>

    </SafeAreaView>
  );
}

function NavItem({
  icon,
  label,
  ativo,
  onPress,
}: {
  icon: string;
  label: string;
  ativo: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.navItem} accessibilityRole="button">
      <View style={[styles.navIconWrap, ativo && styles.navIconActive]}>
        <Text style={[styles.navIcon, !ativo && { opacity: 0.55 }]}>{icon}</Text>
      </View>
      <Text style={[styles.navLabel, ativo && styles.navLabelActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F1FB" },
  
  // CABEÇALHO
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "ios" ? 10 : 16,
    paddingBottom: 10,
    backgroundColor: "#F4F1FB",
  },
  brand: { 
    fontSize: 27, 
    fontWeight: "800", 
    color: "#7B57D1", 
    letterSpacing: -0.5 
  },
  avatar: {
    backgroundColor: "#E8E0FF",
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#6A4C9C",
    fontWeight: "800",
    fontSize: 18,
  },

  content: { flex: 1 },
  
  // BARRA INFERIOR
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E7E2F3",
    paddingTop: 8,
    paddingBottom: Platform.OS === "ios" ? 6 : 12,
  },
  navItem: { flex: 1, alignItems: "center" },
  navIconWrap: { paddingHorizontal: 22, paddingVertical: 5, borderRadius: 18 },
  navIconActive: { backgroundColor: "#E6DEFA" },
  navIcon: { fontSize: 18 },
  navLabel: { fontSize: 12, color: "#8A8799", marginTop: 4, fontWeight: "600" },
  navLabelActive: { color: "#4B2FA0", fontWeight: "800" },

  // MENU SUSPENSO (MODAL)
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  menuBox: {
    position: "absolute",
    top: Platform.OS === "ios" ? 65 : 75,
    right: 20,
    backgroundColor: "white",
    borderRadius: 12,
    width: 190,
    shadowColor: "#2A1458",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#ECE7F8",
    overflow: "hidden",
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  menuText: {
    fontSize: 15,
    color: "#33323B",
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3EEFA",
    marginHorizontal: 10,
  },
});