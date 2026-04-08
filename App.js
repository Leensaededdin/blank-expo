import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
} from "react-native";
import { handleInput, clearInput, getCompletedOrders } from "./order";

export default function App() {
  const [messages, setMessages] = useState([
    "Welcome to the Loyalty App!",
    "Press the chat button to start ordering.",
  ]);
  const [input, setInput] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [orders, setOrders] = useState(0);

  function openChat() {
    clearInput();
    const introMessages = handleInput("");
    setMessages(introMessages);
    setModalVisible(true);
    setOrders(getCompletedOrders());
  }

  function sendMessage() {
    if (!input.trim()) return;

    const userMessage = `You: ${input}`;
    const botReplies = handleInput(input);
    setMessages((prev) => [...prev, userMessage, ...botReplies]);
    setInput("");
    setOrders(getCompletedOrders());
  }

  const points = orders * 10;
  const nextReward = 10 - (orders % 10 || 10);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Food Loyalty App</Text>
        <Text style={styles.subtitle}>Every 10th order is free</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your Loyalty Progress</Text>

        <Text style={styles.statLabel}>Completed Orders</Text>
        <Text style={styles.statValue}>{orders}</Text>

        <Text style={styles.statLabel}>Points Collected</Text>
        <Text style={styles.statValue}>{points}</Text>

        <Text style={styles.rewardText}>
          {orders > 0 && orders % 10 === 0
            ? "You earned a free order!"
            : `${nextReward} more order(s) until your free 10th order.`}
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>How it works</Text>
        <Text style={styles.infoText}>• Each completed order counts toward your reward</Text>
        <Text style={styles.infoText}>• Your 10th order is free</Text>
        <Text style={styles.infoText}>• Use the chat button below to place an order</Text>
      </View>

      <TouchableOpacity style={styles.fab} onPress={openChat}>
        <Text style={styles.fabText}>Chat</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Ordering Bot</Text>

            <ScrollView style={styles.chatArea}>
              {messages.map((msg, index) => (
                <Text key={index} style={styles.message}>
                  {msg}
                </Text>
              ))}
            </ScrollView>

            <TextInput
              style={styles.input}
              placeholder="Type here..."
              value={input}
              onChangeText={setInput}
            />

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
                <Text style={styles.buttonText}>Send</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.buttonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fb",
    padding: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#222",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
    color: "#222",
  },
  statLabel: {
    fontSize: 15,
    color: "#666",
    marginTop: 8,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111",
  },
  rewardText: {
    marginTop: 16,
    fontSize: 16,
    color: "#2c6e49",
    fontWeight: "600",
  },
  infoBox: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
    color: "#222",
  },
  infoText: {
    fontSize: 15,
    color: "#444",
    marginBottom: 6,
  },
  fab: {
    position: "absolute",
    right: 24,
    bottom: 32,
    backgroundColor: "#111827",
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  fabText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
  },
  modalBox: {
    backgroundColor: "white",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    height: "75%",
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
    color: "#222",
  },
  chatArea: {
    flex: 1,
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    marginBottom: 10,
    color: "#333",
    backgroundColor: "#f3f4f6",
    padding: 10,
    borderRadius: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  sendButton: {
    flex: 1,
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  closeButton: {
    flex: 1,
    backgroundColor: "#6b7280",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
});