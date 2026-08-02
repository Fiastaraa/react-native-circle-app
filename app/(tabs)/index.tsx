import React from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const posts = [
  {
    id: "1",
    name: "John Doe",
    username: "@john",
    time: "2h",
    post: "Belajar React Native menggunakan Expo 🚀",
    likes: 120,
    comments: 20,
    repost: 5,
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: "2",
    name: "Jane Smith",
    username: "@jane",
    time: "4h",
    post: "Hari ini berhasil membuat Home Screen Circle App.",
    likes: 98,
    comments: 15,
    repost: 8,
    avatar: "https://i.pravatar.cc/150?img=21",
  },
  {
    id: "3",
    name: "Michael",
    username: "@michael",
    time: "6h",
    post: "FlatList jauh lebih efisien dibanding ScrollView.",
    likes: 65,
    comments: 12,
    repost: 3,
    avatar: "https://i.pravatar.cc/150?img=35",
  },
  {
    id: "4",
    name: "Alex",
    username: "@alex",
    time: "8h",
    post: "React Native sangat cocok untuk membuat aplikasi mobile.",
    likes: 212,
    comments: 31,
    repost: 16,
    avatar: "https://i.pravatar.cc/150?img=45",
  },
];

export default function HomeScreen() {
  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.name}>{item.name}</Text>

          <Text style={styles.username}>
            {item.username} • {item.time}
          </Text>
        </View>

        <Text style={styles.post}>{item.post}</Text>

        <View style={styles.actionRow}>
          <TouchableOpacity>
            <Text>❤️ {item.likes}</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text>💬 {item.comments}</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text>🔁 {item.repost}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <Text style={styles.logo}>Circle</Text>
      </View>

      {/* Create Post */}

      <View style={styles.createPost}>
        <Image
          source={{
            uri: "https://i.pravatar.cc/150?img=5",
          }}
          style={styles.avatar}
        />

        <TouchableOpacity style={styles.input}>
          <Text style={styles.placeholder}>What's happening?</Text>
        </TouchableOpacity>
      </View>

      {/* Feed */}

      <FlatList
        data={posts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    padding: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#00B761",
  },

  createPost: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  input: {
    flex: 1,
    marginLeft: 12,
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 25,
  },

  placeholder: {
    color: "#777",
  },

  card: {
    flexDirection: "row",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },

  content: {
    flex: 1,
    marginLeft: 12,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  name: {
    fontWeight: "bold",
    fontSize: 16,
  },

  username: {
    color: "gray",
    fontSize: 13,
  },

  post: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    width: 180,
  },
});
