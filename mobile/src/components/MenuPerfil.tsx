// src/components/HeaderPerfil.tsx
import React, { useState } from 'react';
import { View, Text, Pressable, Modal, StyleSheet, TouchableOpacity } from 'react-native';

export function HeaderPerfil() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <View style={styles.container}>
      {/* O Botão Redondo com a letra B */}
      <Pressable 
        style={styles.avatar} 
        onPress={() => setMenuAberto(!menuAberto)}
      >
        <Text style={styles.avatarText}>B</Text>
      </Pressable>

      {/* O Menu Dropdown (usando Modal para ficar por cima de tudo) */}
      <Modal
        transparent={true}
        visible={menuAberto}
        animationType="fade"
        onRequestClose={() => setMenuAberto(false)}
      >
        {/* Fundo escuro invisível para fechar o menu ao clicar fora */}
        <Pressable style={styles.overlay} onPress={() => setMenuAberto(false)}>
          
          {/* O quadrado do menu */}
          <View style={styles.menuBox}>
            <TouchableOpacity style={styles.menuItem} onPress={() => { /* Navegar para Perfil */ setMenuAberto(false); }}>
              <Text style={styles.menuText}>👤 Visualizar Perfil</Text>
            </TouchableOpacity>
            
            <View style={styles.divider} />
            
            <TouchableOpacity style={styles.menuItem} onPress={() => { /* Lógica de Logout aqui */ setMenuAberto(false); }}>
              <Text style={[styles.menuText, { color: '#d9534f' }]}>🚪 Sair da conta</Text>
            </TouchableOpacity>
          </View>
          
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-end', // Joga o botão para a direita
    paddingRight: 20,
    paddingTop: 10,
  },
  avatar: {
    backgroundColor: '#E8E0FF', // Roxo claro da sua imagem
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#6A4C9C',
    fontWeight: 'bold',
    fontSize: 16,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.1)', // Leve escurecida no fundo
  },
  menuBox: {
    position: 'absolute',
    top: 60, // Posição logo abaixo do botão
    right: 20,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 5,
    width: 200,
    // Sombra para iOS e Android
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuItem: {
    padding: 15,
  },
  menuText: {
    fontSize: 16,
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginHorizontal: 10,
  }
});