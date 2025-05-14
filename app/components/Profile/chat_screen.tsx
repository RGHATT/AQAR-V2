import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Timestamp } from "firebase/firestore";
import { FIRESTORE_DB, FIREBASE_AUTH } from "../../firebase/config";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack"; // Correct import
import { Icon } from "@rneui/base";
import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";
import i18n from "../../i18n/I18n";

// Define RootStackParamList in the file or import it
type RootStackParamList = {
  TabNavigator: undefined;
  ChatList: undefined;
  Chat: { userId: string; userName: string };
};

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

interface ChatScreenProps {
  navigation: StackNavigationProp<RootStackParamList, "Chat">;
  route: RouteProp<RootStackParamList, "Chat">;
}

const sendMessage = async (
  senderId: string,
  receiverId: string,
  text: string
) => {
  try {
    const chatId = [senderId, receiverId].sort().join("_");
    const messageRef = doc(
      collection(FIRESTORE_DB, `messages/chat_${chatId}/messages`)
    );
    const timestamp = new Date().toISOString();
    await setDoc(messageRef, {
      senderId,
      text,
      timestamp: serverTimestamp(),
    });

    await Promise.all([
      updateDoc(doc(FIRESTORE_DB, "users", senderId), {
        lastMessage: text,
        lastMessageTime: timestamp,
      }),
      updateDoc(doc(FIRESTORE_DB, "users", receiverId), {
        lastMessage: text,
        lastMessageTime: timestamp,
      }),
    ]);
  } catch (error) {
    console.error("Error sending message:", error);
  }
};

const ChatScreen: React.FC<ChatScreenProps> = ({ route, navigation }) => {
  const { userId, userName } = route.params;
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const currentUser = FIREBASE_AUTH.currentUser;
  const { theme } = useTheme();
  const isFirestoreTimestamp = (timestamp: any): timestamp is Timestamp => {
    return timestamp && typeof timestamp.toDate === "function";
  };

  useEffect(() => {
    if (!currentUser) return;

    const chatId = [currentUser.uid, userId].sort().join("_");
    const messagesRef = collection(
      FIRESTORE_DB,
      `messages/chat_${chatId}/messages`
    );
    const q = query(messagesRef, orderBy("timestamp", "asc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const messageList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Message[];
        setMessages(messageList);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching messages:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [userId]);

  const handleSend = async () => {
    if (!newMessage.trim() || !currentUser) return;
    await sendMessage(currentUser.uid, userId, newMessage.trim());
    setNewMessage("");
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageContainer,
        item.senderId === currentUser?.uid
          ? styles.sentMessage
          : styles.receivedMessage,
      ]}
    >
      <Text
        style={
          item.senderId === currentUser?.uid
            ? styles.messageText
            : styles.receivedMessageText
        }
      >
        {item.text}
      </Text>
      <Text
        style={
          item.senderId === currentUser?.uid
            ? styles.receivedMessageTime
            : styles.messageTime
        }
      >
        {(() => {
          let date;
          if (isFirestoreTimestamp(item.timestamp)) {
            // Firestore Timestamp
            date = item.timestamp.toDate();
          } else if (
            item.timestamp &&
            !isNaN(new Date(item.timestamp).getTime())
          ) {
            // String or millisecond timestamp
            date = new Date(item.timestamp);
          } else {
            return "Invalid Time";
          }
          return date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          });
        })()}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <View style={tailwind`flex-row items-center self-start p-3`}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
          style={tailwind`mx-2 mr-5`}
        >
          <Icon
            size={30}
            name="arrow-back-outline"
            type="ionicon"
            color={theme.iconPrimary}
          />
        </TouchableOpacity>
        <Text style={tailwind`font-bold text-[${theme.text}] text-2xl`}>
          {userName}
        </Text>
      </View>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messageList}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={newMessage}
          onChangeText={setNewMessage}
          placeholder={i18n.t("type_message")}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>{i18n.t("send")}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  header: {
    padding: 15,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#333" },
  messageList: { padding: 10 },
  messageContainer: {
    maxWidth: "80%",
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
  },
  sentMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#4CBB17",
  },
  receivedMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#E5E5EA",
  },
  messageText: { color: "#FFFFFF", fontSize: 16 },
  receivedMessageText: { color: "#333", fontSize: 16 },
  messageTime: { color: "#999", fontSize: 12, marginTop: 5 },
  receivedMessageTime: { color: "#FFFFFF", fontSize: 12, marginTop: 5 },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 20,
    padding: 10,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: "#4CBB17",
    borderRadius: 20,
    padding: 10,
    justifyContent: "center",
  },
  sendButtonText: { color: "#FFFFFF", fontWeight: "bold" },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ChatScreen;
