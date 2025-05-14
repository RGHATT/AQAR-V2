import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
} from "react-native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { FIRESTORE_DB, FIREBASE_AUTH } from "../../firebase/config"; // Adjust path as needed
import { NavigationProp } from "@react-navigation/native";
import {
  collection,
  QuerySnapshot,
  DocumentData,
  onSnapshot,
} from "firebase/firestore";
import { signOut } from "firebase/auth"; // For logout functionality
import tailwind from "twrnc";
import { Icon } from "@rneui/base";
import i18n from "../../i18n/I18n";
import { useTheme } from "../../context/themeContext";

// Define the type for a user
interface User {
  uid: string;
  email: string;
  displayName?: string; // Optional: for user name
  photoURL?: string; // Optional: for avatar
  lastMessage?: string; // Optional: for message preview
  lastMessageTime?: string; // Optional: for timestamp
}

// Define navigation prop types
type ChatListScreenNavigationProp = NavigationProp<{
  Chat: { userId: string; userName: string };
}>;

interface ChatListScreenProps {
  navigation: ChatListScreenNavigationProp;
}

const ChatListScreen: React.FC<ChatListScreenProps> = ({ navigation }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    setLoading(true);
    const unsubscribeAuth = FIREBASE_AUTH.onAuthStateChanged((user) => {
      if (!user) {
        console.log("Not signed in");
        setUsers([]);
        setLoading(false);
        return;
      }

      const unsubscribeSnapshot = onSnapshot(
        collection(FIRESTORE_DB, "users"),
        (snapshot: QuerySnapshot<DocumentData>) => {
          const userList = snapshot.docs
            .map((doc) => {
              const data = doc.data();
              return {
                uid: data.id || doc.id,
                email: data.email || "",
                displayName: data.displayName || "",
                photoURL: data.pfp || "",
                lastMessage: data.lastMessage || "",
                lastMessageTime: data.lastMessageTime || "",
              } as User;
            })
            // .filter(
            //   (user: User) =>
            //     user.uid && user.uid !== FIREBASE_AUTH.currentUser?.uid
            // );
            .filter(
              (user: User) =>
                user.uid &&
                user.uid !== FIREBASE_AUTH.currentUser?.uid &&
                user.lastMessage // Only include users with a lastMessage
            );
          setUsers(userList);
          setLoading(false);
        },
        (error) => {
          console.error("Error fetching users:", error.code, error.message);
          setLoading(false);
        }
      );

      return () => unsubscribeSnapshot();
    });

    return () => unsubscribeAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(FIREBASE_AUTH);
      // Navigation to Login screen will be handled by auth state listener
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const renderItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={styles.userItem}
      onPress={() =>
        navigation.navigate("Chat", {
          userId: item.uid,
          userName: item.displayName || item.email,
        })
      }
    >
      {item.photoURL ? (
        <Image source={{ uri: item.photoURL }} style={styles.avatar} />
      ) : (
        <FontAwesome size={30} color="#4CBB17" name="user" />
      )}
      <View style={styles.userInfo}>
        <Text style={styles.userName}>
          {item.displayName || item.email.split("@")[0]}
        </Text>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage || "Start a conversation"}
        </Text>
      </View>
      <Text style={styles.timestamp}>
        {item.lastMessageTime
          ? new Date(item.lastMessageTime).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
            })
          : ""}
      </Text>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No message found. Start a chat!</Text>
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
          {i18n.t("messages")}
        </Text>
      </View>
      <FlatList
        data={users}
        keyExtractor={(item) => item.uid}
        renderItem={renderItem}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5", // Light background for modern look
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  logoutButton: {
    fontSize: 16,
    color: "#FF3B30", // Red for logout action
  },
  listContent: {
    padding: 10,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2, // Shadow for Android
    shadowColor: "#000", // Shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  lastMessage: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  timestamp: {
    fontSize: 12,
    color: "#999",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
  },
});

export default ChatListScreen;
